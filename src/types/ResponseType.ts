import { IMetadata } from "../interfaces/IMetadata";

export type ResponseType<T> = {
    results: number;
    metaData: IMetadata;
    data: T[];
}