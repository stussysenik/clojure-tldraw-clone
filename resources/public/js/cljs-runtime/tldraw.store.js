goog.provide('tldraw.store');
tldraw.store.counter = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
/**
 * Generate a unique shape ID: 'shape:<timestamp>-<counter>'
 */
tldraw.store.next_id = (function tldraw$store$next_id(){
return ["shape:",cljs.core.str.cljs$core$IFn$_invoke$arity$1(Date.now()),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(tldraw.store.counter,cljs.core.inc))].join('');
});
/**
 * Add a shape to the state map. Returns updated state map.
 */
tldraw.store.create_shape_pure = (function tldraw$store$create_shape_pure(state,shape){
var shape_with_id = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(shape);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return tldraw.store.next_id();
}
})(),new cljs.core.Keyword(null,"rotation","rotation",-1728051644),(0),new cljs.core.Keyword(null,"opacity","opacity",397153780),1.0], null),shape], 0));
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"shapes","shapes",1897594879),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(shape_with_id)], null),shape_with_id),new cljs.core.Keyword("page","order","page/order",-1270661243),cljs.core.conj,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(shape_with_id));
});
/**
 * Update a shape's properties in the state map.
 */
tldraw.store.update_shape_pure = (function tldraw$store$update_shape_pure(var_args){
var args__5732__auto__ = [];
var len__5726__auto___52741 = arguments.length;
var i__5727__auto___52742 = (0);
while(true){
if((i__5727__auto___52742 < len__5726__auto___52741)){
args__5732__auto__.push((arguments[i__5727__auto___52742]));

var G__52743 = (i__5727__auto___52742 + (1));
i__5727__auto___52742 = G__52743;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return tldraw.store.update_shape_pure.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(tldraw.store.update_shape_pure.cljs$core$IFn$_invoke$arity$variadic = (function (state,id,f,args){
var temp__5802__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"shapes","shapes",1897594879),id], null));
if(cljs.core.truth_(temp__5802__auto__)){
var shape = temp__5802__auto__;
var updated = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f,shape,args);
return cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"shapes","shapes",1897594879),id], null),updated);
} else {
return state;
}
}));

(tldraw.store.update_shape_pure.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(tldraw.store.update_shape_pure.cljs$lang$applyTo = (function (seq52721){
var G__52722 = cljs.core.first(seq52721);
var seq52721__$1 = cljs.core.next(seq52721);
var G__52723 = cljs.core.first(seq52721__$1);
var seq52721__$2 = cljs.core.next(seq52721__$1);
var G__52724 = cljs.core.first(seq52721__$2);
var seq52721__$3 = cljs.core.next(seq52721__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__52722,G__52723,G__52724,seq52721__$3);
}));

/**
 * Remove shapes by ids from the state map.
 */
tldraw.store.delete_shapes_pure = (function tldraw$store$delete_shapes_pure(state,ids){
var id_set = cljs.core.set(ids);
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"shapes","shapes",1897594879),(function (p1__52725_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,p1__52725_SHARP_,ids);
})),new cljs.core.Keyword("page","order","page/order",-1270661243),(function (p1__52726_SHARP_){
return cljs.core.remove.cljs$core$IFn$_invoke$arity$2(id_set,p1__52726_SHARP_);
})),new cljs.core.Keyword(null,"selected","selected",574897764),clojure.set.difference,id_set);
});
/**
 * Set the selection to the given shape ids.
 */
tldraw.store.set_selected_pure = (function tldraw$store$set_selected_pure(state,ids){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"selected","selected",574897764),cljs.core.set(ids));
});
/**
 * Toggle a shape id in the selection set.
 */
tldraw.store.toggle_selected_pure = (function tldraw$store$toggle_selected_pure(state,id){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"selected","selected",574897764),(function (sel){
if(cljs.core.contains_QMARK_(sel,id)){
return cljs.core.disj.cljs$core$IFn$_invoke$arity$2(sel,id);
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sel,id);
}
}));
});
/**
 * Update camera position/zoom.
 */
tldraw.store.set_camera_pure = (function tldraw$store$set_camera_pure(var_args){
var args__5732__auto__ = [];
var len__5726__auto___52744 = arguments.length;
var i__5727__auto___52745 = (0);
while(true){
if((i__5727__auto___52745 < len__5726__auto___52744)){
args__5732__auto__.push((arguments[i__5727__auto___52745]));

var G__52746 = (i__5727__auto___52745 + (1));
i__5727__auto___52745 = G__52746;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return tldraw.store.set_camera_pure.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(tldraw.store.set_camera_pure.cljs$core$IFn$_invoke$arity$variadic = (function (state,f,args){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"camera","camera",-1190348585),(function (p1__52727_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f,p1__52727_SHARP_,args);
}));
}));

(tldraw.store.set_camera_pure.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(tldraw.store.set_camera_pure.cljs$lang$applyTo = (function (seq52728){
var G__52729 = cljs.core.first(seq52728);
var seq52728__$1 = cljs.core.next(seq52728);
var G__52730 = cljs.core.first(seq52728__$1);
var seq52728__$2 = cljs.core.next(seq52728__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__52729,G__52730,seq52728__$2);
}));

/**
 * Transition to a new tool state.
 */
tldraw.store.set_tool_pure = (function tldraw$store$set_tool_pure(state,tool_state){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"tool","tool",-1298696470),tool_state);
});
/**
 * Set the full page order vector.
 */
tldraw.store.reorder_shapes_pure = (function tldraw$store$reorder_shapes_pure(state,order){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword("page","order","page/order",-1270661243),order);
});
/**
 * Create a shape, recording history.
 */
tldraw.store.create_shape_BANG_ = (function tldraw$store$create_shape_BANG_(hist,shape){
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic(hist,tldraw.store.create_shape_pure,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shape], 0));
});
/**
 * Update a shape by id, recording history.
 */
tldraw.store.update_shape_BANG_ = (function tldraw$store$update_shape_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___52747 = arguments.length;
var i__5727__auto___52748 = (0);
while(true){
if((i__5727__auto___52748 < len__5726__auto___52747)){
args__5732__auto__.push((arguments[i__5727__auto___52748]));

var G__52749 = (i__5727__auto___52748 + (1));
i__5727__auto___52748 = G__52749;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return tldraw.store.update_shape_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(tldraw.store.update_shape_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (hist,id,f,args){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic(tldraw.state.commit_BANG_,hist,tldraw.store.update_shape_pure,id,f,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([args], 0));
}));

(tldraw.store.update_shape_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(tldraw.store.update_shape_BANG_.cljs$lang$applyTo = (function (seq52731){
var G__52732 = cljs.core.first(seq52731);
var seq52731__$1 = cljs.core.next(seq52731);
var G__52733 = cljs.core.first(seq52731__$1);
var seq52731__$2 = cljs.core.next(seq52731__$1);
var G__52734 = cljs.core.first(seq52731__$2);
var seq52731__$3 = cljs.core.next(seq52731__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__52732,G__52733,G__52734,seq52731__$3);
}));

/**
 * Delete shapes by ids, recording history.
 */
tldraw.store.delete_shapes_BANG_ = (function tldraw$store$delete_shapes_BANG_(hist,ids){
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic(hist,tldraw.store.delete_shapes_pure,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ids], 0));
});
/**
 * Set the current selection.
 */
tldraw.store.select_shapes_BANG_ = (function tldraw$store$select_shapes_BANG_(hist,ids){
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic(hist,tldraw.store.set_selected_pure,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ids], 0));
});
/**
 * Toggle a shape in/out of selection.
 */
tldraw.store.toggle_selection_BANG_ = (function tldraw$store$toggle_selection_BANG_(hist,id){
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic(hist,tldraw.store.toggle_selected_pure,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([id], 0));
});
/**
 * Select all shapes on the current page.
 */
tldraw.store.select_all_BANG_ = (function tldraw$store$select_all_BANG_(hist){
var all_ids = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(tldraw.state.present(hist),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("page","order","page/order",-1270661243)], null));
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic(hist,tldraw.store.set_selected_pure,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([all_ids], 0));
});
/**
 * Clear selection.
 */
tldraw.store.deselect_all_BANG_ = (function tldraw$store$deselect_all_BANG_(hist){
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic(hist,tldraw.store.set_selected_pure,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.PersistentVector.EMPTY], 0));
});
/**
 * Update the camera, recording history.
 */
tldraw.store.set_camera_BANG_ = (function tldraw$store$set_camera_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___52750 = arguments.length;
var i__5727__auto___52751 = (0);
while(true){
if((i__5727__auto___52751 < len__5726__auto___52750)){
args__5732__auto__.push((arguments[i__5727__auto___52751]));

var G__52752 = (i__5727__auto___52751 + (1));
i__5727__auto___52751 = G__52752;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return tldraw.store.set_camera_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(tldraw.store.set_camera_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (hist,f,args){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$5(tldraw.state.commit_BANG_,hist,tldraw.store.set_camera_pure,f,args);
}));

(tldraw.store.set_camera_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(tldraw.store.set_camera_BANG_.cljs$lang$applyTo = (function (seq52735){
var G__52736 = cljs.core.first(seq52735);
var seq52735__$1 = cljs.core.next(seq52735);
var G__52737 = cljs.core.first(seq52735__$1);
var seq52735__$2 = cljs.core.next(seq52735__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__52736,G__52737,seq52735__$2);
}));

/**
 * Set the current tool machine state, recording history.
 */
tldraw.store.set_tool_BANG_ = (function tldraw$store$set_tool_BANG_(hist,tool_state){
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic(hist,tldraw.store.set_tool_pure,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([tool_state], 0));
});
/**
 * Bring selected shapes to front of draw order.
 */
tldraw.store.bring_to_front_BANG_ = (function tldraw$store$bring_to_front_BANG_(hist){
var state = tldraw.state.present(hist);
var selected = new cljs.core.Keyword(null,"selected","selected",574897764).cljs$core$IFn$_invoke$arity$1(state);
var new_order = cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(selected,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(selected,new cljs.core.Keyword("page","order","page/order",-1270661243).cljs$core$IFn$_invoke$arity$1(state))));
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic(hist,tldraw.store.reorder_shapes_pure,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new_order], 0));
});
/**
 * Send selected shapes backward in draw order.
 */
tldraw.store.send_backward_BANG_ = (function tldraw$store$send_backward_BANG_(hist){
var state = tldraw.state.present(hist);
var selected = new cljs.core.Keyword(null,"selected","selected",574897764).cljs$core$IFn$_invoke$arity$1(state);
var new_order = cljs.core.vec((function (p1__52738_SHARP_){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic(cljs.core.take.cljs$core$IFn$_invoke$arity$2((1),p1__52738_SHARP_),selected,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.drop.cljs$core$IFn$_invoke$arity$2((1),p1__52738_SHARP_)], 0));
})(cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(selected,new cljs.core.Keyword("page","order","page/order",-1270661243).cljs$core$IFn$_invoke$arity$1(state)))));
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic(hist,tldraw.store.reorder_shapes_pure,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new_order], 0));
});
tldraw.store.get_shape = (function tldraw$store$get_shape(hist,id){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(tldraw.state.present(hist),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"shapes","shapes",1897594879),id], null));
});
tldraw.store.get_shapes = (function tldraw$store$get_shapes(hist,ids){
return cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p1__52739_SHARP_){
return tldraw.store.get_shape(hist,p1__52739_SHARP_);
}),ids);
});
tldraw.store.all_shapes = (function tldraw$store$all_shapes(hist){
return cljs.core.vals(new cljs.core.Keyword(null,"shapes","shapes",1897594879).cljs$core$IFn$_invoke$arity$1(tldraw.state.present(hist)));
});
tldraw.store.selected_shapes = (function tldraw$store$selected_shapes(hist){
var state = tldraw.state.present(hist);
return cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p1__52740_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"shapes","shapes",1897594879),p1__52740_SHARP_], null));
}),new cljs.core.Keyword(null,"selected","selected",574897764).cljs$core$IFn$_invoke$arity$1(state));
});
tldraw.store.get_camera = (function tldraw$store$get_camera(hist){
return new cljs.core.Keyword(null,"camera","camera",-1190348585).cljs$core$IFn$_invoke$arity$1(tldraw.state.present(hist));
});
tldraw.store.get_tool = (function tldraw$store$get_tool(hist){
return new cljs.core.Keyword(null,"tool","tool",-1298696470).cljs$core$IFn$_invoke$arity$1(tldraw.state.present(hist));
});

//# sourceMappingURL=tldraw.store.js.map
