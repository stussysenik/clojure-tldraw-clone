goog.provide('tldraw.core');
if((typeof tldraw !== 'undefined') && (typeof tldraw.core !== 'undefined') && (typeof tldraw.core.app_hist !== 'undefined')){
} else {
tldraw.core.app_hist = tldraw.state.create_history.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"shapes","shapes",1897594879),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"camera","camera",-1190348585),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0),new cljs.core.Keyword(null,"z","z",-789527183),1.0], null),new cljs.core.Keyword(null,"tool","tool",-1298696470),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"machine","machine",-1389886154),new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"idle","idle",-2007156861),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"idle","idle",-2007156861)], null)], null),new cljs.core.Keyword(null,"selected","selected",574897764),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword("page","order","page/order",-1270661243),cljs.core.PersistentVector.EMPTY], null));
}
if((typeof tldraw !== 'undefined') && (typeof tldraw.core !== 'undefined') && (typeof tldraw.core.tool_ctx !== 'undefined')){
} else {
tldraw.core.tool_ctx = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"origin","origin",1037372088),null,new cljs.core.Keyword(null,"drag-origin","drag-origin",-1585589939),null,new cljs.core.Keyword(null,"start-origin","start-origin",-1636628559),null,new cljs.core.Keyword(null,"brush","brush",498034117),null,new cljs.core.Keyword(null,"brush-origin","brush-origin",-741596349),null,new cljs.core.Keyword(null,"hit","hit",1909257382),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),null,new cljs.core.Keyword(null,"bounds","bounds",1691609455),null], null)], null));
}
tldraw.core.action_map = (function tldraw$core$action_map(hist){
return cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"set-rect-origin","set-rect-origin",-1130752448),new cljs.core.Keyword(null,"update-brush","update-brush",187464897),new cljs.core.Keyword(null,"commit-brush","commit-brush",428162369),new cljs.core.Keyword(null,"deselect-all","deselect-all",2035853484),new cljs.core.Keyword(null,"set-pan-origin","set-pan-origin",-1498159091),new cljs.core.Keyword(null,"select-shape","select-shape",146401296),new cljs.core.Keyword(null,"preview-rect","preview-rect",-1273822057),new cljs.core.Keyword(null,"commit-translate","commit-translate",1945733816),new cljs.core.Keyword(null,"pan-camera","pan-camera",1046371898),new cljs.core.Keyword(null,"translate-shapes","translate-shapes",129404572),new cljs.core.Keyword(null,"create-rect","create-rect",-1174168995)],[(function (ctx,e){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"origin","origin",1037372088),new cljs.core.Keyword(null,"point","point",1813198264).cljs$core$IFn$_invoke$arity$1(e));
}),(function (ctx,e){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"brush","brush",498034117),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"origin","origin",1037372088),new cljs.core.Keyword(null,"brush-origin","brush-origin",-741596349).cljs$core$IFn$_invoke$arity$1(ctx),new cljs.core.Keyword(null,"current","current",-1088038603),new cljs.core.Keyword(null,"point","point",1813198264).cljs$core$IFn$_invoke$arity$1(e)], null));
}),(function (ctx,e){
var bo = new cljs.core.Keyword(null,"brush-origin","brush-origin",-741596349).cljs$core$IFn$_invoke$arity$1(ctx);
var p = new cljs.core.Keyword(null,"point","point",1813198264).cljs$core$IFn$_invoke$arity$1(e);
var min_x = (function (){var x__5090__auto__ = new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(bo);
var y__5091__auto__ = new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(p);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var min_y = (function (){var x__5090__auto__ = new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(bo);
var y__5091__auto__ = new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(p);
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var w = Math.abs((new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(p) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(bo)));
var h = Math.abs((new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(p) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(bo)));
if((((w > (2))) && ((h > (2))))){
var st_52902 = tldraw.state.present(hist);
var in_rect_52903 = tldraw.geometry.shapes_in_rect(new cljs.core.Keyword(null,"shapes","shapes",1897594879).cljs$core$IFn$_invoke$arity$1(st_52902),new cljs.core.Keyword("page","order","page/order",-1270661243).cljs$core$IFn$_invoke$arity$1(st_52902),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),min_x,new cljs.core.Keyword(null,"y","y",-1757859776),min_y,new cljs.core.Keyword(null,"w","w",354169001),w,new cljs.core.Keyword(null,"h","h",1109658740),h], null));
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"modifiers","modifiers",50378834).cljs$core$IFn$_invoke$arity$1(e),new cljs.core.Keyword(null,"shift","shift",997140064))){
var seq__52888_52904 = cljs.core.seq(in_rect_52903);
var chunk__52889_52905 = null;
var count__52890_52906 = (0);
var i__52891_52907 = (0);
while(true){
if((i__52891_52907 < count__52890_52906)){
var s_52908 = chunk__52889_52905.cljs$core$IIndexed$_nth$arity$2(null,i__52891_52907);
tldraw.store.toggle_selection_BANG_(hist,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(s_52908));


var G__52909 = seq__52888_52904;
var G__52910 = chunk__52889_52905;
var G__52911 = count__52890_52906;
var G__52912 = (i__52891_52907 + (1));
seq__52888_52904 = G__52909;
chunk__52889_52905 = G__52910;
count__52890_52906 = G__52911;
i__52891_52907 = G__52912;
continue;
} else {
var temp__5804__auto___52913 = cljs.core.seq(seq__52888_52904);
if(temp__5804__auto___52913){
var seq__52888_52914__$1 = temp__5804__auto___52913;
if(cljs.core.chunked_seq_QMARK_(seq__52888_52914__$1)){
var c__5525__auto___52915 = cljs.core.chunk_first(seq__52888_52914__$1);
var G__52916 = cljs.core.chunk_rest(seq__52888_52914__$1);
var G__52917 = c__5525__auto___52915;
var G__52918 = cljs.core.count(c__5525__auto___52915);
var G__52919 = (0);
seq__52888_52904 = G__52916;
chunk__52889_52905 = G__52917;
count__52890_52906 = G__52918;
i__52891_52907 = G__52919;
continue;
} else {
var s_52920 = cljs.core.first(seq__52888_52914__$1);
tldraw.store.toggle_selection_BANG_(hist,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(s_52920));


var G__52921 = cljs.core.next(seq__52888_52914__$1);
var G__52922 = null;
var G__52923 = (0);
var G__52924 = (0);
seq__52888_52904 = G__52921;
chunk__52889_52905 = G__52922;
count__52890_52906 = G__52923;
i__52891_52907 = G__52924;
continue;
}
} else {
}
}
break;
}
} else {
tldraw.store.select_shapes_BANG_(hist,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092),in_rect_52903));
}
} else {
}

return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ctx,new cljs.core.Keyword(null,"brush","brush",498034117),null,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"brush-origin","brush-origin",-741596349),null], 0));
}),(function (ctx,_){
tldraw.store.deselect_all_BANG_(hist);

return ctx;
}),(function (ctx,e){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"origin","origin",1037372088),new cljs.core.Keyword(null,"screen-point","screen-point",-970975477).cljs$core$IFn$_invoke$arity$1(e));
}),(function (ctx,e){
var temp__5802__auto___52925 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(e,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"hit","hit",1909257382),new cljs.core.Keyword(null,"shape","shape",1190694006),new cljs.core.Keyword(null,"id","id",-1388402092)], null));
if(cljs.core.truth_(temp__5802__auto___52925)){
var id_52926 = temp__5802__auto___52925;
if(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"modifiers","modifiers",50378834).cljs$core$IFn$_invoke$arity$1(e),new cljs.core.Keyword(null,"shift","shift",997140064))){
tldraw.store.toggle_selection_BANG_(hist,id_52926);
} else {
tldraw.store.select_shapes_BANG_(hist,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [id_52926], null));
}
} else {
}

return ctx;
}),(function (ctx,e){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"brush","brush",498034117),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"origin","origin",1037372088),new cljs.core.Keyword(null,"origin","origin",1037372088).cljs$core$IFn$_invoke$arity$1(ctx),new cljs.core.Keyword(null,"current","current",-1088038603),new cljs.core.Keyword(null,"point","point",1813198264).cljs$core$IFn$_invoke$arity$1(e)], null));
}),(function (ctx,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ctx,new cljs.core.Keyword(null,"drag-origin","drag-origin",-1585589939),null,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"start-origin","start-origin",-1636628559),null], 0));
}),(function (ctx,e){
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"screen-point","screen-point",-970975477).cljs$core$IFn$_invoke$arity$1(e)) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"origin","origin",1037372088).cljs$core$IFn$_invoke$arity$1(ctx)));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"screen-point","screen-point",-970975477).cljs$core$IFn$_invoke$arity$1(e)) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"origin","origin",1037372088).cljs$core$IFn$_invoke$arity$1(ctx)));
tldraw.store.set_camera_BANG_(hist,(function (cam){
return tldraw.events.camera_pan(cam,dx,dy);
}));

return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"origin","origin",1037372088),new cljs.core.Keyword(null,"screen-point","screen-point",-970975477).cljs$core$IFn$_invoke$arity$1(e));
}),(function (ctx,e){
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"point","point",1813198264).cljs$core$IFn$_invoke$arity$1(e)) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"drag-origin","drag-origin",-1585589939).cljs$core$IFn$_invoke$arity$1(ctx)));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"point","point",1813198264).cljs$core$IFn$_invoke$arity$1(e)) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"drag-origin","drag-origin",-1585589939).cljs$core$IFn$_invoke$arity$1(ctx)));
var seq__52892_52927 = cljs.core.seq(tldraw.store.selected_shapes(hist));
var chunk__52893_52928 = null;
var count__52894_52929 = (0);
var i__52895_52930 = (0);
while(true){
if((i__52895_52930 < count__52894_52929)){
var shape_52931 = chunk__52893_52928.cljs$core$IIndexed$_nth$arity$2(null,i__52895_52930);
tldraw.store.update_shape_BANG_(hist,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(shape_52931),((function (seq__52892_52927,chunk__52893_52928,count__52894_52929,i__52895_52930,shape_52931,dx,dy){
return (function (s){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(s,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core._PLUS_,dx),new cljs.core.Keyword(null,"y","y",-1757859776),cljs.core._PLUS_,dy);
});})(seq__52892_52927,chunk__52893_52928,count__52894_52929,i__52895_52930,shape_52931,dx,dy))
);


var G__52932 = seq__52892_52927;
var G__52933 = chunk__52893_52928;
var G__52934 = count__52894_52929;
var G__52935 = (i__52895_52930 + (1));
seq__52892_52927 = G__52932;
chunk__52893_52928 = G__52933;
count__52894_52929 = G__52934;
i__52895_52930 = G__52935;
continue;
} else {
var temp__5804__auto___52936 = cljs.core.seq(seq__52892_52927);
if(temp__5804__auto___52936){
var seq__52892_52937__$1 = temp__5804__auto___52936;
if(cljs.core.chunked_seq_QMARK_(seq__52892_52937__$1)){
var c__5525__auto___52938 = cljs.core.chunk_first(seq__52892_52937__$1);
var G__52939 = cljs.core.chunk_rest(seq__52892_52937__$1);
var G__52940 = c__5525__auto___52938;
var G__52941 = cljs.core.count(c__5525__auto___52938);
var G__52942 = (0);
seq__52892_52927 = G__52939;
chunk__52893_52928 = G__52940;
count__52894_52929 = G__52941;
i__52895_52930 = G__52942;
continue;
} else {
var shape_52943 = cljs.core.first(seq__52892_52937__$1);
tldraw.store.update_shape_BANG_(hist,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(shape_52943),((function (seq__52892_52927,chunk__52893_52928,count__52894_52929,i__52895_52930,shape_52943,seq__52892_52937__$1,temp__5804__auto___52936,dx,dy){
return (function (s){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(s,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core._PLUS_,dx),new cljs.core.Keyword(null,"y","y",-1757859776),cljs.core._PLUS_,dy);
});})(seq__52892_52927,chunk__52893_52928,count__52894_52929,i__52895_52930,shape_52943,seq__52892_52937__$1,temp__5804__auto___52936,dx,dy))
);


var G__52944 = cljs.core.next(seq__52892_52937__$1);
var G__52945 = null;
var G__52946 = (0);
var G__52947 = (0);
seq__52892_52927 = G__52944;
chunk__52893_52928 = G__52945;
count__52894_52929 = G__52946;
i__52895_52930 = G__52947;
continue;
}
} else {
}
}
break;
}

return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"drag-origin","drag-origin",-1585589939),new cljs.core.Keyword(null,"point","point",1813198264).cljs$core$IFn$_invoke$arity$1(e));
}),(function (ctx,e){
var ox = new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"origin","origin",1037372088).cljs$core$IFn$_invoke$arity$1(ctx));
var oy = new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"origin","origin",1037372088).cljs$core$IFn$_invoke$arity$1(ctx));
var ex = new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"point","point",1813198264).cljs$core$IFn$_invoke$arity$1(e));
var ey = new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"point","point",1813198264).cljs$core$IFn$_invoke$arity$1(e));
var min_x = (function (){var x__5090__auto__ = ox;
var y__5091__auto__ = ex;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var min_y = (function (){var x__5090__auto__ = oy;
var y__5091__auto__ = ey;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var w = Math.abs((ex - ox));
var h = Math.abs((ey - oy));
if(((function (){var x__5087__auto__ = w;
var y__5088__auto__ = h;
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})() > (3))){
tldraw.store.create_shape_BANG_(hist,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"rectangle","rectangle",293163262),new cljs.core.Keyword(null,"x","x",2099068185),min_x,new cljs.core.Keyword(null,"y","y",-1757859776),min_y,new cljs.core.Keyword(null,"props","props",453281727),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"geo","geo",-2054400503),new cljs.core.Keyword(null,"rectangle","rectangle",293163262),new cljs.core.Keyword(null,"w","w",354169001),(function (){var x__5087__auto__ = w;
var y__5088__auto__ = (3);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})(),new cljs.core.Keyword(null,"h","h",1109658740),(function (){var x__5087__auto__ = h;
var y__5088__auto__ = (3);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})(),new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"black","black",1294279647)], null)], null));
} else {
}

tldraw.store.set_tool_BANG_(hist,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"machine","machine",-1389886154),new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"idle","idle",-2007156861),new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"idle","idle",-2007156861)], null)], null));

return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ctx,new cljs.core.Keyword(null,"brush","brush",498034117),null,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"origin","origin",1037372088),null], 0));
})]);
});
tldraw.core.dispatch_event = (function tldraw$core$dispatch_event(event_type,e){
var app = tldraw.state.present(tldraw.core.app_hist);
var tool_state = new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(app);
var machine_def = cljs.core.get.cljs$core$IFn$_invoke$arity$2(tldraw.tools.tool_registry,new cljs.core.Keyword(null,"machine","machine",-1389886154).cljs$core$IFn$_invoke$arity$1(tool_state));
var ctx = cljs.core.deref(tldraw.core.tool_ctx);
var state_event = tldraw.events.pointer_event(event_type,e,new cljs.core.Keyword(null,"camera","camera",-1190348585).cljs$core$IFn$_invoke$arity$1(app),new cljs.core.Keyword(null,"shapes","shapes",1897594879).cljs$core$IFn$_invoke$arity$1(app),new cljs.core.Keyword("page","order","page/order",-1270661243).cljs$core$IFn$_invoke$arity$1(app));
var new_tool_state = tldraw.machine.send(machine_def,tool_state,state_event,tldraw.core.action_map(tldraw.core.app_hist));
tldraw.store.set_tool_BANG_(tldraw.core.app_hist,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(new_tool_state,new cljs.core.Keyword(null,"context","context",-830191113)));

return cljs.core.reset_BANG_(tldraw.core.tool_ctx,new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(new_tool_state));
});
tldraw.core.dispatch_zoom = (function tldraw$core$dispatch_zoom(e){
var delta = e.deltaY;
var scale = (((delta < (0)))?1.1:0.9);
var sx = e.clientX;
var sy = e.clientY;
return tldraw.store.set_camera_BANG_(tldraw.core.app_hist,(function (cam){
return tldraw.events.camera_zoom(cam,sx,sy,scale);
}));
});
tldraw.core.handle_pointer_down = (function tldraw$core$handle_pointer_down(e){
return tldraw.core.dispatch_event(new cljs.core.Keyword(null,"pointer-down","pointer-down",-1200366430),e);
});
tldraw.core.handle_pointer_move = (function tldraw$core$handle_pointer_move(e){
return tldraw.core.dispatch_event(new cljs.core.Keyword(null,"pointer-move","pointer-move",-1201253217),e);
});
tldraw.core.handle_pointer_up = (function tldraw$core$handle_pointer_up(e){
return tldraw.core.dispatch_event(new cljs.core.Keyword(null,"pointer-up","pointer-up",2064730732),e);
});
tldraw.core.handle_wheel = (function tldraw$core$handle_wheel(e){
return tldraw.core.dispatch_zoom(e);
});
tldraw.core.handle_key_down = (function tldraw$core$handle_key_down(e){
var key = e.key;
var mod_QMARK_ = (function (){var or__5002__auto__ = e.ctrlKey;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return e.metaKey;
}
})();
var shift_QMARK_ = e.shiftKey;
if(cljs.core.truth_((function (){var and__5000__auto__ = mod_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(key,"z")) && (cljs.core.not(shift_QMARK_)));
} else {
return and__5000__auto__;
}
})())){
e.preventDefault();

return tldraw.state.undo_BANG_(tldraw.core.app_hist);
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = mod_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
var or__5002__auto__ = (function (){var and__5000__auto____$1 = shift_QMARK_;
if(cljs.core.truth_(and__5000__auto____$1)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(key,"Z");
} else {
return and__5000__auto____$1;
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(key,"y");
}
} else {
return and__5000__auto__;
}
})())){
e.preventDefault();

return tldraw.state.redo_BANG_(tldraw.core.app_hist);
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = mod_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(key,"a");
} else {
return and__5000__auto__;
}
})())){
e.preventDefault();

return tldraw.store.select_all_BANG_(tldraw.core.app_hist);
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = (function (){var fexpr__52896 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["Backspace",null,"Delete",null], null), null);
return (fexpr__52896.cljs$core$IFn$_invoke$arity$1 ? fexpr__52896.cljs$core$IFn$_invoke$arity$1(key) : fexpr__52896.call(null,key));
})();
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.seq(new cljs.core.Keyword(null,"selected","selected",574897764).cljs$core$IFn$_invoke$arity$1(tldraw.state.present(tldraw.core.app_hist)));
} else {
return and__5000__auto__;
}
})())){
e.preventDefault();

return tldraw.store.delete_shapes_BANG_(tldraw.core.app_hist,new cljs.core.Keyword(null,"selected","selected",574897764).cljs$core$IFn$_invoke$arity$1(tldraw.state.present(tldraw.core.app_hist)));
} else {
return null;
}
}
}
}
});
tldraw.core.handle_select_tool = (function tldraw$core$handle_select_tool(tool_kw){
var md = cljs.core.get.cljs$core$IFn$_invoke$arity$2(tldraw.tools.tool_registry,tool_kw);
tldraw.store.set_tool_BANG_(tldraw.core.app_hist,tldraw.machine.initial_state(md));

return cljs.core.reset_BANG_(tldraw.core.tool_ctx,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"origin","origin",1037372088),null,new cljs.core.Keyword(null,"drag-origin","drag-origin",-1585589939),null,new cljs.core.Keyword(null,"start-origin","start-origin",-1636628559),null,new cljs.core.Keyword(null,"brush","brush",498034117),null,new cljs.core.Keyword(null,"brush-origin","brush-origin",-741596349),null,new cljs.core.Keyword(null,"hit","hit",1909257382),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),null,new cljs.core.Keyword(null,"bounds","bounds",1691609455),null], null)], null));
});
tldraw.core.app = (function tldraw$core$app(){
var f__35704__auto__ = (function (){
if(goog.DEBUG){
var temp__5804__auto___52948 = tldraw.core.app.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___52948)){
var f__35628__auto___52949 = temp__5804__auto___52948;
(f__35628__auto___52949.cljs$core$IFn$_invoke$arity$0 ? f__35628__auto___52949.cljs$core$IFn$_invoke$arity$0() : f__35628__auto___52949.call(null));
} else {
}
} else {
}

var full_state = uix.core.use_atom(tldraw.core.app_hist);
var state = new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(full_state);
var map__52899 = state;
var map__52899__$1 = cljs.core.__destructure_map(map__52899);
var shapes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52899__$1,new cljs.core.Keyword(null,"shapes","shapes",1897594879));
var order = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52899__$1,new cljs.core.Keyword("page","order","page/order",-1270661243));
var selected = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52899__$1,new cljs.core.Keyword(null,"selected","selected",574897764));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52899__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var tool = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52899__$1,new cljs.core.Keyword(null,"tool","tool",-1298696470));
var tool_state = uix.core.use_atom(tldraw.core.tool_ctx);
var brush = new cljs.core.Keyword(null,"brush","brush",498034117).cljs$core$IFn$_invoke$arity$1(tool_state);
var current_tool = new cljs.core.Keyword(null,"machine","machine",-1389886154).cljs$core$IFn$_invoke$arity$1(tool);
uix.hooks.alpha.use_effect.cljs$core$IFn$_invoke$arity$2((function (){
window.addEventListener("keydown",tldraw.core.handle_key_down);

return (function (){
return window.removeEventListener("keydown",tldraw.core.handle_key_down);
});
}),[]);

return uix.compiler.aot._GT_el("div",[{'style':{'width':"100%",'height':"100%",'position':"relative",'overflow':"hidden",'background':"#fafafa"}}],[uix.compiler.alpha.component_element(tldraw.ui.canvas.infinite_canvas,[cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"page-order","page-order",-2130105728),new cljs.core.Keyword(null,"on-pointer-move","on-pointer-move",-775121695),new cljs.core.Keyword(null,"selected","selected",574897764),new cljs.core.Keyword(null,"brush","brush",498034117),new cljs.core.Keyword(null,"on-wheel","on-wheel",-1971630708),new cljs.core.Keyword(null,"on-pointer-up","on-pointer-up",385194000),new cljs.core.Keyword(null,"camera","camera",-1190348585),new cljs.core.Keyword(null,"on-pointer-down","on-pointer-down",573334138),new cljs.core.Keyword(null,"shapes","shapes",1897594879)],[order,tldraw.core.handle_pointer_move,selected,brush,tldraw.core.handle_wheel,tldraw.core.handle_pointer_up,camera,tldraw.core.handle_pointer_down,shapes])],[]),uix.compiler.aot._GT_el("div",[{'style':{'position':"fixed",'top':"8px",'left':"8px",'fontSize':"11px",'color':"#d4d4d8",'pointerEvents':"none",'userSelect':"none",'fontFamily':"monospace"}}],[["shapes:",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(shapes))," | undo:",cljs.core.str.cljs$core$IFn$_invoke$arity$1(tldraw.state.history_depth(tldraw.core.app_hist))].join('')]),uix.compiler.alpha.component_element(tldraw.ui.toolbar.toolbar,[new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"current-tool","current-tool",-941025603),current_tool,new cljs.core.Keyword(null,"on-select-tool","on-select-tool",979520743),tldraw.core.handle_select_tool,new cljs.core.Keyword(null,"can-undo?","can-undo?",1175089574),tldraw.state.can_undo_QMARK_(tldraw.core.app_hist),new cljs.core.Keyword(null,"can-redo?","can-redo?",1502250971),tldraw.state.can_redo_QMARK_(tldraw.core.app_hist),new cljs.core.Keyword(null,"on-undo","on-undo",1431156958),(function (){
return tldraw.state.undo_BANG_(tldraw.core.app_hist);
}),new cljs.core.Keyword(null,"on-redo","on-redo",819992239),(function (){
return tldraw.state.redo_BANG_(tldraw.core.app_hist);
})], null)],[])]);
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__52900 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__52901 = tldraw.core.app;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__52901);

try{return f__35704__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__52900);
}} else {
return f__35704__auto__();
}
});

(tldraw.core.app.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.core.app,"tldraw.core/app");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__35637__auto___52950 = globalThis.uix.dev.signature_BANG_();
(sig__35637__auto___52950.cljs$core$IFn$_invoke$arity$4 ? sig__35637__auto___52950.cljs$core$IFn$_invoke$arity$4(tldraw.core.app,"(uix/use-atom app-hist)(uix/use-atom tool-ctx)(hooks/use-effect (fn [] (.addEventListener js/window \"keydown\" handle-key-down) (fn [] (.removeEventListener js/window \"keydown\" handle-key-down))) [])",null,null) : sig__35637__auto___52950.call(null,tldraw.core.app,"(uix/use-atom app-hist)(uix/use-atom tool-ctx)(hooks/use-effect (fn [] (.addEventListener js/window \"keydown\" handle-key-down) (fn [] (.removeEventListener js/window \"keydown\" handle-key-down))) [])",null,null));

globalThis.uix.dev.register_BANG_(tldraw.core.app,tldraw.core.app.displayName);

(tldraw.core.app.fast_refresh_signature = sig__35637__auto___52950);
} else {
}
} else {
}

if((typeof tldraw !== 'undefined') && (typeof tldraw.core !== 'undefined') && (typeof tldraw.core.root !== 'undefined')){
} else {
tldraw.core.root = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
tldraw.core.init_BANG_ = (function tldraw$core$init_BANG_(){
if(cljs.core.truth_(cljs.core.deref(tldraw.core.root))){
} else {
cljs.core.reset_BANG_(tldraw.core.root,uix.dom.create_root.cljs$core$IFn$_invoke$arity$1(document.getElementById("app")));
}

return uix.dom.render_root(uix.compiler.alpha.component_element(tldraw.core.app,[null],[]),cljs.core.deref(tldraw.core.root));
});
tldraw.core.main = (function tldraw$core$main(){
return tldraw.core.init_BANG_();
});
goog.exportSymbol('tldraw.core.main', tldraw.core.main);
tldraw.core.init_BANG_();

//# sourceMappingURL=tldraw.core.js.map
