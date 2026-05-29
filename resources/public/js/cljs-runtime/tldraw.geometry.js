goog.provide('tldraw.geometry');
/**
 * Convert screen coordinates to page coordinates given camera.
 */
tldraw.geometry.screen__GT_page = (function tldraw$geometry$screen__GT_page(p__30995,sx,sy){
var map__30996 = p__30995;
var map__30996__$1 = cljs.core.__destructure_map(map__30996);
var _camera = map__30996__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30996__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30996__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var z = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30996__$1,new cljs.core.Keyword(null,"z","z",-789527183));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((sx - x) / z),new cljs.core.Keyword(null,"y","y",-1757859776),((sy - y) / z)], null);
});
/**
 * Convert page coordinates to screen coordinates given camera.
 */
tldraw.geometry.page__GT_screen = (function tldraw$geometry$page__GT_screen(p__30997,px,py){
var map__30998 = p__30997;
var map__30998__$1 = cljs.core.__destructure_map(map__30998);
var _camera = map__30998__$1;
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30998__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30998__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var z = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30998__$1,new cljs.core.Keyword(null,"z","z",-789527183));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),((px * z) + x),new cljs.core.Keyword(null,"y","y",-1757859776),((py * z) + y)], null);
});
/**
 * Return {:x :y :w :h} bounding box for a shape in page coordinates.
 */
tldraw.geometry.shape_bounds = (function tldraw$geometry$shape_bounds(p__31003){
var map__31004 = p__31003;
var map__31004__$1 = cljs.core.__destructure_map(map__31004);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31004__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31004__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31004__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var props = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31004__$1,new cljs.core.Keyword(null,"props","props",453281727));
var G__31005 = type;
var G__31005__$1 = (((G__31005 instanceof cljs.core.Keyword))?G__31005.fqn:null);
switch (G__31005__$1) {
case "rectangle":
case "ellipse":
case "image":
case "frame":
var w = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(props);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (100);
}
})();
var h = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(props);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (100);
}
})();
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),w,new cljs.core.Keyword(null,"h","h",1109658740),h], null);

break;
case "text":
var w = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(props);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (200);
}
})();
var h = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(props);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (40);
}
})();
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),w,new cljs.core.Keyword(null,"h","h",1109658740),h], null);

break;
case "arrow":
case "line":
case "draw":
var hx = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handles","handles",-1061347879),new cljs.core.Keyword(null,"start","start",-355208981),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0));
var hy = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handles","handles",-1061347879),new cljs.core.Keyword(null,"start","start",-355208981),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0));
var hx2 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handles","handles",-1061347879),new cljs.core.Keyword(null,"end","end",-268185958),new cljs.core.Keyword(null,"x","x",2099068185)], null),(100));
var hy2 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handles","handles",-1061347879),new cljs.core.Keyword(null,"end","end",-268185958),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(100));
var min_x = (function (){var x__5090__auto__ = (function (){var x__5090__auto__ = x;
var y__5091__auto__ = (x + hx);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var y__5091__auto__ = (x + hx2);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var min_y = (function (){var x__5090__auto__ = (function (){var x__5090__auto__ = y;
var y__5091__auto__ = (y + hy);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var y__5091__auto__ = (y + hy2);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var max_x = (function (){var x__5087__auto__ = (function (){var x__5087__auto__ = x;
var y__5088__auto__ = (x + hx);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var y__5088__auto__ = (x + hx2);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var max_y = (function (){var x__5087__auto__ = (function (){var x__5087__auto__ = y;
var y__5088__auto__ = (y + hy);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var y__5088__auto__ = (y + hy2);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),min_x,new cljs.core.Keyword(null,"y","y",-1757859776),min_y,new cljs.core.Keyword(null,"w","w",354169001),(max_x - min_x),new cljs.core.Keyword(null,"h","h",1109658740),(max_y - min_y)], null);

break;
default:
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),x,new cljs.core.Keyword(null,"y","y",-1757859776),y,new cljs.core.Keyword(null,"w","w",354169001),(100),new cljs.core.Keyword(null,"h","h",1109658740),(100)], null);

}
});
/**
 * Shape bounds in screen coordinates.
 */
tldraw.geometry.shape_bounds_screen = (function tldraw$geometry$shape_bounds_screen(camera,shape){
var map__31008 = tldraw.geometry.shape_bounds(shape);
var map__31008__$1 = cljs.core.__destructure_map(map__31008);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31008__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31008__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31008__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31008__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var top_left = tldraw.geometry.page__GT_screen(camera,x,y);
var bottom_right = tldraw.geometry.page__GT_screen(camera,(x + w),(y + h));
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(top_left),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(top_left),new cljs.core.Keyword(null,"w","w",354169001),(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(bottom_right) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(top_left)),new cljs.core.Keyword(null,"h","h",1109658740),(new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(bottom_right) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(top_left))], null);
});
/**
 * Does rectangle {:x :y :w :h} contain point {:x :y}?
 */
tldraw.geometry.rect_contains_QMARK_ = (function tldraw$geometry$rect_contains_QMARK_(p__31013,p__31014){
var map__31015 = p__31013;
var map__31015__$1 = cljs.core.__destructure_map(map__31015);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31015__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31015__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31015__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31015__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var map__31016 = p__31014;
var map__31016__$1 = cljs.core.__destructure_map(map__31016);
var x__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31016__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var px = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31016__$1,new cljs.core.Keyword(null,"px","px",281329899));
var y__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31016__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var py = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31016__$1,new cljs.core.Keyword(null,"py","py",1397985916));
return (((px >= x__$1)) && ((((px <= (x__$1 + w))) && ((((py >= y__$1)) && ((py <= (y__$1 + h))))))));
});
/**
 * Return shapes that contain the given page-coordinate point.
 * Returns shapes in reverse draw order (top shape first).
 */
tldraw.geometry.shapes_at_point = (function tldraw$geometry$shapes_at_point(shapes,page_order,point){
return cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__31018_SHARP_){
return tldraw.geometry.rect_contains_QMARK_(tldraw.geometry.shape_bounds(p1__31018_SHARP_),point);
}),cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p1__31017_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(shapes,p1__31017_SHARP_);
}),cljs.core.reverse(page_order)));
});
/**
 * Top-most shape at point, or nil.
 */
tldraw.geometry.shape_at_point = (function tldraw$geometry$shape_at_point(shapes,page_order,point){
return cljs.core.first(tldraw.geometry.shapes_at_point(shapes,page_order,point));
});
/**
 * Compute the union bounding box of a collection of shapes.
 */
tldraw.geometry.selection_bounds = (function tldraw$geometry$selection_bounds(shapes){
if(cljs.core.seq(shapes)){
var bounds = cljs.core.map.cljs$core$IFn$_invoke$arity$2(tldraw.geometry.shape_bounds,shapes);
var min_x = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.min,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),bounds));
var min_y = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.min,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),bounds));
var max_x = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__31020_SHARP_){
return (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(p1__31020_SHARP_) + new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(p1__31020_SHARP_));
}),bounds));
var max_y = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__31021_SHARP_){
return (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(p1__31021_SHARP_) + new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(p1__31021_SHARP_));
}),bounds));
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),min_x,new cljs.core.Keyword(null,"y","y",-1757859776),min_y,new cljs.core.Keyword(null,"w","w",354169001),(max_x - min_x),new cljs.core.Keyword(null,"h","h",1109658740),(max_y - min_y)], null);
} else {
return null;
}
});
/**
 * Return shapes that intersect the given rectangle.
 */
tldraw.geometry.shapes_in_rect = (function tldraw$geometry$shapes_in_rect(shapes,page_order,p__31028){
var map__31029 = p__31028;
var map__31029__$1 = cljs.core.__destructure_map(map__31029);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31029__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31029__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31029__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31029__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var rx = x;
var ry = y;
var rw = w;
var rh = h;
return cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (shape){
var map__31030 = tldraw.geometry.shape_bounds(shape);
var map__31030__$1 = cljs.core.__destructure_map(map__31030);
var x__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31030__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var sx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31030__$1,new cljs.core.Keyword(null,"sx","sx",-403071592));
var y__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31030__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var sy = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31030__$1,new cljs.core.Keyword(null,"sy","sy",227523849));
var w__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31030__$1,new cljs.core.Keyword(null,"w","w",354169001));
var sw = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31030__$1,new cljs.core.Keyword(null,"sw","sw",833113913));
var h__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31030__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var sh = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31030__$1,new cljs.core.Keyword(null,"sh","sh",-682444007));
return (((sx < (rx + rw))) && (((((sx + sw) > rx)) && ((((sy < (ry + rh))) && (((sy + sh) > ry)))))));
}),cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p1__31027_SHARP_){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(shapes,p1__31027_SHARP_);
}),page_order));
});
tldraw.geometry.grid_size = (20);
/**
 * Snap a point to the nearest grid intersection.
 */
tldraw.geometry.snap_point = (function tldraw$geometry$snap_point(px,py){
var snap = tldraw.geometry.grid_size;
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(snap * Math.round((px / snap))),new cljs.core.Keyword(null,"y","y",-1757859776),(snap * Math.round((py / snap)))], null);
});

//# sourceMappingURL=tldraw.geometry.js.map
