import * as os from "os";
import { Collection, Document, MongoClient, MongoClientOptions, OptionalUnlessRequiredId } from "mongodb";
import { MongoMemoryServer } from "mongodb-memory-server";

export interface Sandbox {
    seedCollection: <T extends Document>(docs: OptionalUnlessRequiredId<T>[]) => Promise<Collection<T>>;
    teardown: () => Promise<void>;
}

export const createSandbox = async (): Promise<Sandbox> => {
    jest.setTimeout(60000); // May take some extra time to download binaries
    const mongod = await MongoMemoryServer.create();
    jest.setTimeout(5000);

    const options: MongoClientOptions = {
        ignoreUndefined: true,
        // Under Jest the driver's lazy `os` import fails silently and the handshake is
        // sent without the required `driver` metadata (mongodb/node-mongodb-native#4992).
        runtimeAdapters: { os },
    };

    const uri = mongod.getUri();
    const client = await MongoClient.connect(uri, options);

    const db = client.db();

    let collectionCounter = 0;
    const generateCollectionName = () => String(collectionCounter++);

    return {
        seedCollection: async <T extends Document>(docs: OptionalUnlessRequiredId<T>[]) => {
            const collectionName = generateCollectionName();
            const collection = db.collection<T>(collectionName);
            await collection.insertMany(docs);
            return collection;
        },
        teardown: async () => {
            await client.close();
            await mongod.stop();
        },
    };
};
