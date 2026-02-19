import {
  CapacitorGoogleMaps,
  LatLngBounds,
  MapType
} from "./chunk-2LQZG3Y6.js";
import {
  Capacitor
} from "./chunk-SCKZ5JJV.js";
import {
  __async
} from "./chunk-EGSMBJJY.js";

// node_modules/@capacitor/google-maps/dist/esm/map.js
var MapCustomElement = class extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    this.innerHTML = "";
    if (Capacitor.getPlatform() == "ios") {
      this.style.overflow = "scroll";
      this.style["-webkit-overflow-scrolling"] = "touch";
      const overflowDiv = document.createElement("div");
      overflowDiv.style.height = "200%";
      this.appendChild(overflowDiv);
    }
  }
};
customElements.define("capacitor-google-map", MapCustomElement);
var GoogleMap = class _GoogleMap {
  constructor(id) {
    this.element = null;
    this.resizeObserver = null;
    this.handleScrollEvent = () => this.updateMapBounds();
    this.id = id;
  }
  /**
   * Creates a new instance of a Google Map
   * @param options
   * @param callback
   * @returns GoogleMap
   */
  static create(options, callback) {
    return __async(this, null, function* () {
      const newMap = new _GoogleMap(options.id);
      if (!options.element) {
        throw new Error("container element is required");
      }
      if (options.config.androidLiteMode === void 0) {
        options.config.androidLiteMode = false;
      }
      newMap.element = options.element;
      newMap.element.dataset.internalId = options.id;
      const elementBounds = yield _GoogleMap.getElementBounds(options.element);
      options.config.width = elementBounds.width;
      options.config.height = elementBounds.height;
      options.config.x = elementBounds.x;
      options.config.y = elementBounds.y;
      options.config.devicePixelRatio = window.devicePixelRatio;
      if (Capacitor.getPlatform() == "android") {
        newMap.initScrolling();
      }
      if (Capacitor.isNativePlatform()) {
        options.element = {};
        const getMapBounds = () => {
          var _a, _b;
          const mapRect = (_b = (_a = newMap.element) === null || _a === void 0 ? void 0 : _a.getBoundingClientRect()) !== null && _b !== void 0 ? _b : {};
          return {
            x: mapRect.x,
            y: mapRect.y,
            width: mapRect.width,
            height: mapRect.height
          };
        };
        const onDisplay = () => {
          CapacitorGoogleMaps.onDisplay({
            id: newMap.id,
            mapBounds: getMapBounds()
          });
        };
        const onResize = () => {
          CapacitorGoogleMaps.onResize({
            id: newMap.id,
            mapBounds: getMapBounds()
          });
        };
        const ionicPage = newMap.element.closest(".ion-page");
        if (Capacitor.getPlatform() === "ios" && ionicPage) {
          ionicPage.addEventListener("ionViewWillEnter", () => {
            setTimeout(() => {
              onDisplay();
            }, 100);
          });
          ionicPage.addEventListener("ionViewDidEnter", () => {
            setTimeout(() => {
              onDisplay();
            }, 100);
          });
        }
        const lastState = {
          width: elementBounds.width,
          height: elementBounds.height,
          isHidden: false
        };
        newMap.resizeObserver = new ResizeObserver(() => {
          if (newMap.element != null) {
            const mapRect = newMap.element.getBoundingClientRect();
            const isHidden = mapRect.width === 0 && mapRect.height === 0;
            if (!isHidden) {
              if (lastState.isHidden) {
                if (Capacitor.getPlatform() === "ios" && !ionicPage) {
                  onDisplay();
                }
              } else if (lastState.width !== mapRect.width || lastState.height !== mapRect.height) {
                onResize();
              }
            }
            lastState.width = mapRect.width;
            lastState.height = mapRect.height;
            lastState.isHidden = isHidden;
          }
        });
        newMap.resizeObserver.observe(newMap.element);
      }
      yield new Promise((resolve, reject) => {
        setTimeout(() => __async(null, null, function* () {
          try {
            yield CapacitorGoogleMaps.create(options);
            resolve(void 0);
          } catch (err) {
            reject(err);
          }
        }), 200);
      });
      if (callback) {
        const onMapReadyListener = yield CapacitorGoogleMaps.addListener("onMapReady", (data) => {
          if (data.mapId == newMap.id) {
            callback(data);
            onMapReadyListener.remove();
          }
        });
      }
      return newMap;
    });
  }
  static getElementBounds(element) {
    return __async(this, null, function* () {
      return new Promise((resolve) => {
        let elementBounds = element.getBoundingClientRect();
        if (elementBounds.width == 0) {
          let retries = 0;
          const boundsInterval = setInterval(function() {
            if (elementBounds.width == 0 && retries < 30) {
              elementBounds = element.getBoundingClientRect();
              retries++;
            } else {
              if (retries == 30) {
                console.warn("Map size could not be determined");
              }
              clearInterval(boundsInterval);
              resolve(elementBounds);
            }
          }, 100);
        } else {
          resolve(elementBounds);
        }
      });
    });
  }
  /**
   * Enable touch events on native map
   *
   * @returns void
   */
  enableTouch() {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.enableTouch({
        id: this.id
      });
    });
  }
  /**
   * Disable touch events on native map
   *
   * @returns void
   */
  disableTouch() {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.disableTouch({
        id: this.id
      });
    });
  }
  /**
   * Enable marker clustering
   *
   * @param minClusterSize - The minimum number of markers that can be clustered together.
   * @defaultValue 4
   *
   * @returns void
   */
  enableClustering(minClusterSize) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.enableClustering({
        id: this.id,
        minClusterSize
      });
    });
  }
  /**
   * Disable marker clustering
   *
   * @returns void
   */
  disableClustering() {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.disableClustering({
        id: this.id
      });
    });
  }
  /**
   * Adds a tile overlay to the map
   *
   * @param tileOverlay
   * @returns created tile overlay id
   */
  addTileOverlay(tileOverlay) {
    return __async(this, null, function* () {
      const res = yield CapacitorGoogleMaps.addTileOverlay({
        id: this.id,
        tileOverlay
      });
      return res.id;
    });
  }
  /**
   * Removes a tile overlay from the map
   *
   * @param id of the tile overlay to remove from the map
   * @returns void
   */
  removeTileOverlay(id) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.removeTileOverlay({
        id: this.id,
        tileOverlayId: id
      });
    });
  }
  /**
   * Adds a marker to the map
   *
   * @param marker
   * @returns created marker id
   */
  addMarker(marker) {
    return __async(this, null, function* () {
      const res = yield CapacitorGoogleMaps.addMarker({
        id: this.id,
        marker
      });
      return res.id;
    });
  }
  /**
   * Adds multiple markers to the map
   *
   * @param markers
   * @returns array of created marker IDs
   */
  addMarkers(markers) {
    return __async(this, null, function* () {
      const res = yield CapacitorGoogleMaps.addMarkers({
        id: this.id,
        markers
      });
      return res.ids;
    });
  }
  /**
   * Remove marker from the map
   *
   * @param id id of the marker to remove from the map
   * @returns
   */
  removeMarker(id) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.removeMarker({
        id: this.id,
        markerId: id
      });
    });
  }
  /**
   * Remove markers from the map
   *
   * @param ids array of ids to remove from the map
   * @returns
   */
  removeMarkers(ids) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.removeMarkers({
        id: this.id,
        markerIds: ids
      });
    });
  }
  addPolygons(polygons) {
    return __async(this, null, function* () {
      const res = yield CapacitorGoogleMaps.addPolygons({
        id: this.id,
        polygons
      });
      return res.ids;
    });
  }
  addPolylines(polylines) {
    return __async(this, null, function* () {
      const res = yield CapacitorGoogleMaps.addPolylines({
        id: this.id,
        polylines
      });
      return res.ids;
    });
  }
  removePolygons(ids) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.removePolygons({
        id: this.id,
        polygonIds: ids
      });
    });
  }
  addCircles(circles) {
    return __async(this, null, function* () {
      const res = yield CapacitorGoogleMaps.addCircles({
        id: this.id,
        circles
      });
      return res.ids;
    });
  }
  removeCircles(ids) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.removeCircles({
        id: this.id,
        circleIds: ids
      });
    });
  }
  removePolylines(ids) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.removePolylines({
        id: this.id,
        polylineIds: ids
      });
    });
  }
  /**
   * Destroy the current instance of the map
   */
  destroy() {
    return __async(this, null, function* () {
      var _a;
      if (Capacitor.getPlatform() == "android") {
        this.disableScrolling();
      }
      if (Capacitor.isNativePlatform()) {
        (_a = this.resizeObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
      }
      this.removeAllMapListeners();
      return CapacitorGoogleMaps.destroy({
        id: this.id
      });
    });
  }
  /**
   * Update the map camera configuration
   *
   * @param config
   * @returns
   */
  setCamera(config) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.setCamera({
        id: this.id,
        config
      });
    });
  }
  getMapType() {
    return __async(this, null, function* () {
      const { type } = yield CapacitorGoogleMaps.getMapType({ id: this.id });
      return MapType[type];
    });
  }
  /**
   * Sets the type of map tiles that should be displayed.
   *
   * @param mapType
   * @returns
   */
  setMapType(mapType) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.setMapType({
        id: this.id,
        mapType
      });
    });
  }
  /**
   * Sets whether indoor maps are shown, where available.
   *
   * @param enabled
   * @returns
   */
  enableIndoorMaps(enabled) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.enableIndoorMaps({
        id: this.id,
        enabled
      });
    });
  }
  /**
   * Controls whether the map is drawing traffic data, if available.
   *
   * @param enabled
   * @returns
   */
  enableTrafficLayer(enabled) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.enableTrafficLayer({
        id: this.id,
        enabled
      });
    });
  }
  /**
   * Show accessibility elements for overlay objects, such as Marker and Polyline.
   *
   * Only available on iOS.
   *
   * @param enabled
   * @returns
   */
  enableAccessibilityElements(enabled) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.enableAccessibilityElements({
        id: this.id,
        enabled
      });
    });
  }
  /**
   * Set whether the My Location dot and accuracy circle is enabled.
   *
   * @param enabled
   * @returns
   */
  enableCurrentLocation(enabled) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.enableCurrentLocation({
        id: this.id,
        enabled
      });
    });
  }
  /**
   * Set padding on the 'visible' region of the view.
   *
   * @param padding
   * @returns
   */
  setPadding(padding) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.setPadding({
        id: this.id,
        padding
      });
    });
  }
  /**
   * Get the map's current viewport latitude and longitude bounds.
   *
   * @returns {LatLngBounds}
   */
  getMapBounds() {
    return __async(this, null, function* () {
      return new LatLngBounds(yield CapacitorGoogleMaps.getMapBounds({
        id: this.id
      }));
    });
  }
  fitBounds(bounds, padding) {
    return __async(this, null, function* () {
      return CapacitorGoogleMaps.fitBounds({
        id: this.id,
        bounds,
        padding
      });
    });
  }
  initScrolling() {
    const ionContents = document.getElementsByTagName("ion-content");
    for (let i = 0; i < ionContents.length; i++) {
      ionContents[i].scrollEvents = true;
    }
    window.addEventListener("ionScroll", this.handleScrollEvent);
    window.addEventListener("scroll", this.handleScrollEvent);
    window.addEventListener("resize", this.handleScrollEvent);
    if (screen.orientation) {
      screen.orientation.addEventListener("change", () => {
        setTimeout(this.updateMapBounds, 500);
      });
    } else {
      window.addEventListener("orientationchange", () => {
        setTimeout(this.updateMapBounds, 500);
      });
    }
  }
  disableScrolling() {
    window.removeEventListener("ionScroll", this.handleScrollEvent);
    window.removeEventListener("scroll", this.handleScrollEvent);
    window.removeEventListener("resize", this.handleScrollEvent);
    if (screen.orientation) {
      screen.orientation.removeEventListener("change", () => {
        setTimeout(this.updateMapBounds, 1e3);
      });
    } else {
      window.removeEventListener("orientationchange", () => {
        setTimeout(this.updateMapBounds, 1e3);
      });
    }
  }
  updateMapBounds() {
    if (this.element) {
      const mapRect = this.element.getBoundingClientRect();
      CapacitorGoogleMaps.onScroll({
        id: this.id,
        mapBounds: {
          x: mapRect.x,
          y: mapRect.y,
          width: mapRect.width,
          height: mapRect.height
        }
      });
    }
  }
  /*
    private findContainerElement(): HTMLElement | null {
      if (!this.element) {
        return null;
      }
  
      let parentElement = this.element.parentElement;
      while (parentElement !== null) {
        if (window.getComputedStyle(parentElement).overflowY !== 'hidden') {
          return parentElement;
        }
  
        parentElement = parentElement.parentElement;
      }
  
      return null;
    }
    */
  /**
   * Set the event listener on the map for 'onCameraIdle' events.
   *
   * @param callback
   * @returns
   */
  setOnCameraIdleListener(callback) {
    return __async(this, null, function* () {
      if (this.onCameraIdleListener) {
        this.onCameraIdleListener.remove();
      }
      if (callback) {
        this.onCameraIdleListener = yield CapacitorGoogleMaps.addListener("onCameraIdle", this.generateCallback(callback));
      } else {
        this.onCameraIdleListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onBoundsChanged' events.
   *
   * @param callback
   * @returns
   */
  setOnBoundsChangedListener(callback) {
    return __async(this, null, function* () {
      if (this.onBoundsChangedListener) {
        this.onBoundsChangedListener.remove();
      }
      if (callback) {
        this.onBoundsChangedListener = yield CapacitorGoogleMaps.addListener("onBoundsChanged", this.generateCallback(callback));
      } else {
        this.onBoundsChangedListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onCameraMoveStarted' events.
   *
   * @param callback
   * @returns
   */
  setOnCameraMoveStartedListener(callback) {
    return __async(this, null, function* () {
      if (this.onCameraMoveStartedListener) {
        this.onCameraMoveStartedListener.remove();
      }
      if (callback) {
        this.onCameraMoveStartedListener = yield CapacitorGoogleMaps.addListener("onCameraMoveStarted", this.generateCallback(callback));
      } else {
        this.onCameraMoveStartedListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onClusterClick' events.
   *
   * @param callback
   * @returns
   */
  setOnClusterClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onClusterClickListener) {
        this.onClusterClickListener.remove();
      }
      if (callback) {
        this.onClusterClickListener = yield CapacitorGoogleMaps.addListener("onClusterClick", this.generateCallback(callback));
      } else {
        this.onClusterClickListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onClusterInfoWindowClick' events.
   *
   * @param callback
   * @returns
   */
  setOnClusterInfoWindowClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onClusterInfoWindowClickListener) {
        this.onClusterInfoWindowClickListener.remove();
      }
      if (callback) {
        this.onClusterInfoWindowClickListener = yield CapacitorGoogleMaps.addListener("onClusterInfoWindowClick", this.generateCallback(callback));
      } else {
        this.onClusterInfoWindowClickListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onInfoWindowClick' events.
   *
   * @param callback
   * @returns
   */
  setOnInfoWindowClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onInfoWindowClickListener) {
        this.onInfoWindowClickListener.remove();
      }
      if (callback) {
        this.onInfoWindowClickListener = yield CapacitorGoogleMaps.addListener("onInfoWindowClick", this.generateCallback(callback));
      } else {
        this.onInfoWindowClickListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onMapClick' events.
   *
   * @param callback
   * @returns
   */
  setOnMapClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onMapClickListener) {
        this.onMapClickListener.remove();
      }
      if (callback) {
        this.onMapClickListener = yield CapacitorGoogleMaps.addListener("onMapClick", this.generateCallback(callback));
      } else {
        this.onMapClickListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onPolygonClick' events.
   *
   * @param callback
   * @returns
   */
  setOnPolygonClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onPolygonClickListener) {
        this.onPolygonClickListener.remove();
      }
      if (callback) {
        this.onPolygonClickListener = yield CapacitorGoogleMaps.addListener("onPolygonClick", this.generateCallback(callback));
      } else {
        this.onPolygonClickListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onCircleClick' events.
   *
   * @param callback
   * @returns
   */
  setOnCircleClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onCircleClickListener)
        [this.onCircleClickListener.remove()];
      if (callback) {
        this.onCircleClickListener = yield CapacitorGoogleMaps.addListener("onCircleClick", this.generateCallback(callback));
      } else {
        this.onCircleClickListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onMarkerClick' events.
   *
   * @param callback
   * @returns
   */
  setOnMarkerClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onMarkerClickListener) {
        this.onMarkerClickListener.remove();
      }
      if (callback) {
        this.onMarkerClickListener = yield CapacitorGoogleMaps.addListener("onMarkerClick", this.generateCallback(callback));
      } else {
        this.onMarkerClickListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onPolylineClick' events.
   *
   * @param callback
   * @returns
   */
  setOnPolylineClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onPolylineClickListener) {
        this.onPolylineClickListener.remove();
      }
      if (callback) {
        this.onPolylineClickListener = yield CapacitorGoogleMaps.addListener("onPolylineClick", this.generateCallback(callback));
      } else {
        this.onPolylineClickListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onMarkerDragStart' events.
   *
   * @param callback
   * @returns
   */
  setOnMarkerDragStartListener(callback) {
    return __async(this, null, function* () {
      if (this.onMarkerDragStartListener) {
        this.onMarkerDragStartListener.remove();
      }
      if (callback) {
        this.onMarkerDragStartListener = yield CapacitorGoogleMaps.addListener("onMarkerDragStart", this.generateCallback(callback));
      } else {
        this.onMarkerDragStartListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onMarkerDrag' events.
   *
   * @param callback
   * @returns
   */
  setOnMarkerDragListener(callback) {
    return __async(this, null, function* () {
      if (this.onMarkerDragListener) {
        this.onMarkerDragListener.remove();
      }
      if (callback) {
        this.onMarkerDragListener = yield CapacitorGoogleMaps.addListener("onMarkerDrag", this.generateCallback(callback));
      } else {
        this.onMarkerDragListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onMarkerDragEnd' events.
   *
   * @param callback
   * @returns
   */
  setOnMarkerDragEndListener(callback) {
    return __async(this, null, function* () {
      if (this.onMarkerDragEndListener) {
        this.onMarkerDragEndListener.remove();
      }
      if (callback) {
        this.onMarkerDragEndListener = yield CapacitorGoogleMaps.addListener("onMarkerDragEnd", this.generateCallback(callback));
      } else {
        this.onMarkerDragEndListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onMyLocationButtonClick' events.
   *
   * @param callback
   * @returns
   */
  setOnMyLocationButtonClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onMyLocationButtonClickListener) {
        this.onMyLocationButtonClickListener.remove();
      }
      if (callback) {
        this.onMyLocationButtonClickListener = yield CapacitorGoogleMaps.addListener("onMyLocationButtonClick", this.generateCallback(callback));
      } else {
        this.onMyLocationButtonClickListener = void 0;
      }
    });
  }
  /**
   * Set the event listener on the map for 'onMyLocationClick' events.
   *
   * @param callback
   * @returns
   */
  setOnMyLocationClickListener(callback) {
    return __async(this, null, function* () {
      if (this.onMyLocationClickListener) {
        this.onMyLocationClickListener.remove();
      }
      if (callback) {
        this.onMyLocationClickListener = yield CapacitorGoogleMaps.addListener("onMyLocationClick", this.generateCallback(callback));
      } else {
        this.onMyLocationClickListener = void 0;
      }
    });
  }
  /**
   * Remove all event listeners on the map.
   *
   * @param callback
   * @returns
   */
  removeAllMapListeners() {
    return __async(this, null, function* () {
      if (this.onBoundsChangedListener) {
        this.onBoundsChangedListener.remove();
        this.onBoundsChangedListener = void 0;
      }
      if (this.onCameraIdleListener) {
        this.onCameraIdleListener.remove();
        this.onCameraIdleListener = void 0;
      }
      if (this.onCameraMoveStartedListener) {
        this.onCameraMoveStartedListener.remove();
        this.onCameraMoveStartedListener = void 0;
      }
      if (this.onClusterClickListener) {
        this.onClusterClickListener.remove();
        this.onClusterClickListener = void 0;
      }
      if (this.onClusterInfoWindowClickListener) {
        this.onClusterInfoWindowClickListener.remove();
        this.onClusterInfoWindowClickListener = void 0;
      }
      if (this.onInfoWindowClickListener) {
        this.onInfoWindowClickListener.remove();
        this.onInfoWindowClickListener = void 0;
      }
      if (this.onMapClickListener) {
        this.onMapClickListener.remove();
        this.onMapClickListener = void 0;
      }
      if (this.onPolylineClickListener) {
        this.onPolylineClickListener.remove();
        this.onPolylineClickListener = void 0;
      }
      if (this.onMarkerClickListener) {
        this.onMarkerClickListener.remove();
        this.onMarkerClickListener = void 0;
      }
      if (this.onPolygonClickListener) {
        this.onPolygonClickListener.remove();
        this.onPolygonClickListener = void 0;
      }
      if (this.onCircleClickListener) {
        this.onCircleClickListener.remove();
        this.onCircleClickListener = void 0;
      }
      if (this.onMarkerDragStartListener) {
        this.onMarkerDragStartListener.remove();
        this.onMarkerDragStartListener = void 0;
      }
      if (this.onMarkerDragListener) {
        this.onMarkerDragListener.remove();
        this.onMarkerDragListener = void 0;
      }
      if (this.onMarkerDragEndListener) {
        this.onMarkerDragEndListener.remove();
        this.onMarkerDragEndListener = void 0;
      }
      if (this.onMyLocationButtonClickListener) {
        this.onMyLocationButtonClickListener.remove();
        this.onMyLocationButtonClickListener = void 0;
      }
      if (this.onMyLocationClickListener) {
        this.onMyLocationClickListener.remove();
        this.onMyLocationClickListener = void 0;
      }
    });
  }
  generateCallback(callback) {
    const mapId = this.id;
    return (data) => {
      if (data.mapId == mapId) {
        callback(data);
      }
    };
  }
};
export {
  GoogleMap,
  LatLngBounds,
  MapType
};
//# sourceMappingURL=@capacitor_google-maps.js.map
