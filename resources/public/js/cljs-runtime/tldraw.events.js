goog.provide('tldraw.events');
/**
 * Extract active modifier keys from a browser event.
 */
tldraw.events.modifiers = (function tldraw$events$modifiers(e){
var G__25740 = cljs.core.PersistentHashSet.EMPTY;
var G__25740__$1 = (cljs.core.truth_(e.shiftKey)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__25740,new cljs.core.Keyword(null,"shift","shift",997140064)):G__25740);
var G__25740__$2 = (cljs.core.truth_(e.altKey)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__25740__$1,new cljs.core.Keyword(null,"alt","alt",-3214426)):G__25740__$1);
var G__25740__$3 = (cljs.core.truth_(e.ctrlKey)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__25740__$2,new cljs.core.Keyword(null,"ctrl","ctrl",361402094)):G__25740__$2);
if(cljs.core.truth_(e.metaKey)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__25740__$3,new cljs.core.Keyword(null,"meta","meta",1499536964));
} else {
return G__25740__$3;
}
});
/**
 * Create a normalized pointer event from a browser MouseEvent.
 * camera is the current camera map {:x :y :z}.
 */
tldraw.events.pointer_event = (function tldraw$events$pointer_event(type,e,camera,shapes,page_order){
var sx = e.clientX;
var sy = e.clientY;
var page_point = tldraw.geometry.screen__GT_page(camera,sx,sy);
var shape = tldraw.geometry.shape_at_point(shapes,page_order,page_point);
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"point","point",1813198264),page_point,new cljs.core.Keyword(null,"screen-point","screen-point",-970975477),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),sx,new cljs.core.Keyword(null,"y","y",-1757859776),sy], null),new cljs.core.Keyword(null,"hit","hit",1909257382),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"bounds","bounds",1691609455),(cljs.core.truth_(shape)?tldraw.geometry.shape_bounds(shape):null)], null),new cljs.core.Keyword(null,"modifiers","modifiers",50378834),tldraw.events.modifiers(e),new cljs.core.Keyword(null,"button","button",1456579943),e.button], null);
});
/**
 * Create a normalized keyboard event from a browser KeyboardEvent.
 */
tldraw.events.key_event = (function tldraw$events$key_event(type,e){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"key","key",-1516042587),e.key,new cljs.core.Keyword(null,"code","code",1586293142),e.code,new cljs.core.Keyword(null,"modifiers","modifiers",50378834),tldraw.events.modifiers(e)], null);
});
/**
 * Return new camera state after zooming by delta at a screen point.
 */
tldraw.events.camera_zoom = (function tldraw$events$camera_zoom(p__25762,screen_x,screen_y,delta){
var map__25765 = p__25762;
var map__25765__$1 = cljs.core.__destructure_map(map__25765);
var camera = map__25765__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25765__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25765__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var z = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25765__$1,new cljs.core.Keyword(null,"z","z",-789527183));
var new_z = (function (){var x__5087__auto__ = 0.05;
var y__5088__auto__ = (function (){var x__5090__auto__ = 32.0;
var y__5091__auto__ = (z * delta);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var factor = ((new_z / z) - 1.0);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(x - (screen_x * factor)),new cljs.core.Keyword(null,"y","y",-1757859776),(y - (screen_y * factor)),new cljs.core.Keyword(null,"z","z",-789527183),new_z], null);
});
/**
 * Return new camera state after panning by dx,dy in screen space.
 */
tldraw.events.camera_pan = (function tldraw$events$camera_pan(p__25770,dx,dy){
var map__25773 = p__25770;
var map__25773__$1 = cljs.core.__destructure_map(map__25773);
var camera = map__25773__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25773__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25773__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var z = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25773__$1,new cljs.core.Keyword(null,"z","z",-789527183));
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(x + dx),new cljs.core.Keyword(null,"y","y",-1757859776),(y + dy),new cljs.core.Keyword(null,"z","z",-789527183),z], null);
});

//# sourceMappingURL=tldraw.events.js.map
