import TileLayer from "ol/layer/Tile";
import XYZ from 'ol/source/XYZ';
import {monkey_patch_brightness_greyscale_layer} from './TileLayerMonkeyPatchedBrightnessGreyscale';

export const layer_open_street_map = monkey_patch_brightness_greyscale_layer(new TileLayer({
    source: new XYZ({
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        attributions: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>',
        maxZoom: 19,
    })
}));
