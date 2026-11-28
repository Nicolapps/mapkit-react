import React from '../../node_modules/react';
import MapProps from './MapProps';
import { MapKitToken } from '../util/token';
/**
 * `forwardRef` does not preserve type parameters, so the component is re-typed
 * as a generic function. `Token` is inferred from the `token` prop, which lets
 * a custom `load` be typed for the exact token type passed in.
 */
declare const Map: <Token extends MapKitToken = MapKitToken>(props: MapProps<Token> & {
    children?: React.ReactNode;
} & React.RefAttributes<mapkit.Map | null>) => React.ReactElement | null;
export default Map;
