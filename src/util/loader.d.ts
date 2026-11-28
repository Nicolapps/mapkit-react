import { MapKitToken } from './token';
/**
 * Updates the token (or token provider) used by MapKit JS authorization.
 * Safe to call after MapKit has already been initialized.
 */
export declare function setMapKitToken(token: MapKitToken): void;
/**
 * Loads the MapKit JS API with the given token or token provider.
 *
 * If the library is already loaded or loading, this function will not attempt
 * to load it a second time. The token provider is always updated so later
 * MapKit authorization requests use the latest value.
 *
 * @param token The MapKit JS token, or a function that returns one
 * @returns A promise resolving when the library is loaded.
 */
export default function load(token: MapKitToken): Promise<void>;
