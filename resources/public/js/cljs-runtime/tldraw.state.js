goog.provide('tldraw.state');
/**
 * Create an undo-ring atom seeded with initial-state.
 * max-history caps the number of undo steps (default 1000).
 * Beyond the cap, oldest states are discarded.
 */
tldraw.state.create_history = (function tldraw$state$create_history(var_args){
var G__52709 = arguments.length;
switch (G__52709) {
case 1:
return tldraw.state.create_history.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return tldraw.state.create_history.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(tldraw.state.create_history.cljs$core$IFn$_invoke$arity$1 = (function (initial_state){
return tldraw.state.create_history.cljs$core$IFn$_invoke$arity$2(initial_state,(1000));
}));

(tldraw.state.create_history.cljs$core$IFn$_invoke$arity$2 = (function (initial_state,max_history){
return cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"past","past",182249289),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"present","present",-1224645465),initial_state,new cljs.core.Keyword(null,"future","future",1877842724),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"max","max",61366548),max_history], null));
}));

(tldraw.state.create_history.cljs$lang$maxFixedArity = 2);

/**
 * Apply f to present state, recording the change for undo.
 * f receives the current present and any extra args.
 * Only records history when the state actually changes (via not=).
 * Caps history at the max configured in create-history.
 */
tldraw.state.commit_BANG_ = (function tldraw$state$commit_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___52718 = arguments.length;
var i__5727__auto___52719 = (0);
while(true){
if((i__5727__auto___52719 < len__5726__auto___52718)){
args__5732__auto__.push((arguments[i__5727__auto___52719]));

var G__52720 = (i__5727__auto___52719 + (1));
i__5727__auto___52719 = G__52720;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(tldraw.state.commit_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (hist,f,args){
var old_present = new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(hist));
var new_present = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f,old_present,args);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(old_present,new_present)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(hist,(function (h){
var past_SINGLEQUOTE_ = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"past","past",182249289).cljs$core$IFn$_invoke$arity$1(h),old_present);
var max = new cljs.core.Keyword(null,"max","max",61366548).cljs$core$IFn$_invoke$arity$1(h);
var past_SINGLEQUOTE__SINGLEQUOTE_ = (((cljs.core.count(past_SINGLEQUOTE_) > max))?cljs.core.subvec.cljs$core$IFn$_invoke$arity$2(past_SINGLEQUOTE_,(1)):past_SINGLEQUOTE_);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(h,new cljs.core.Keyword(null,"past","past",182249289),past_SINGLEQUOTE__SINGLEQUOTE_),new cljs.core.Keyword(null,"present","present",-1224645465),new_present),new cljs.core.Keyword(null,"future","future",1877842724),cljs.core.PersistentVector.EMPTY);
}));
} else {
}

return new_present;
}));

(tldraw.state.commit_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(tldraw.state.commit_BANG_.cljs$lang$applyTo = (function (seq52710){
var G__52711 = cljs.core.first(seq52710);
var seq52710__$1 = cljs.core.next(seq52710);
var G__52712 = cljs.core.first(seq52710__$1);
var seq52710__$2 = cljs.core.next(seq52710__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__52711,G__52712,seq52710__$2);
}));

/**
 * Step backward: push present onto future, pop from past to become present.
 * Returns the new present state, or nil if already at history start.
 */
tldraw.state.undo_BANG_ = (function tldraw$state$undo_BANG_(hist){
var result = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(hist,(function (p__52713){
var map__52714 = p__52713;
var map__52714__$1 = cljs.core.__destructure_map(map__52714);
var past = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52714__$1,new cljs.core.Keyword(null,"past","past",182249289));
var present = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52714__$1,new cljs.core.Keyword(null,"present","present",-1224645465));
var future = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52714__$1,new cljs.core.Keyword(null,"future","future",1877842724));
if(cljs.core.seq(past)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"past","past",182249289),cljs.core.pop(past),new cljs.core.Keyword(null,"present","present",-1224645465),cljs.core.peek(past),new cljs.core.Keyword(null,"future","future",1877842724),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(future,present)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"past","past",182249289),past,new cljs.core.Keyword(null,"present","present",-1224645465),present,new cljs.core.Keyword(null,"future","future",1877842724),future], null);
}
}));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(hist)),new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(result))){
return new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(result);
} else {
return null;
}
});
/**
 * Step forward: push present onto past, pop from future to become present.
 * Returns the new present state, or nil if already at history end.
 */
tldraw.state.redo_BANG_ = (function tldraw$state$redo_BANG_(hist){
var result = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(hist,(function (p__52715){
var map__52716 = p__52715;
var map__52716__$1 = cljs.core.__destructure_map(map__52716);
var past = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52716__$1,new cljs.core.Keyword(null,"past","past",182249289));
var present = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52716__$1,new cljs.core.Keyword(null,"present","present",-1224645465));
var future = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52716__$1,new cljs.core.Keyword(null,"future","future",1877842724));
if(cljs.core.seq(future)){
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"past","past",182249289),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(past,present),new cljs.core.Keyword(null,"present","present",-1224645465),cljs.core.peek(future),new cljs.core.Keyword(null,"future","future",1877842724),cljs.core.pop(future)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"past","past",182249289),past,new cljs.core.Keyword(null,"present","present",-1224645465),present,new cljs.core.Keyword(null,"future","future",1877842724),future], null);
}
}));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(hist)),new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(result))){
return new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(result);
} else {
return null;
}
});
tldraw.state.present = (function tldraw$state$present(hist){
return new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(hist));
});
tldraw.state.can_undo_QMARK_ = (function tldraw$state$can_undo_QMARK_(hist){
return cljs.core.boolean$(cljs.core.seq(new cljs.core.Keyword(null,"past","past",182249289).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(hist))));
});
tldraw.state.can_redo_QMARK_ = (function tldraw$state$can_redo_QMARK_(hist){
return cljs.core.boolean$(cljs.core.seq(new cljs.core.Keyword(null,"future","future",1877842724).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(hist))));
});
/**
 * Number of undo steps available (past states count).
 */
tldraw.state.history_depth = (function tldraw$state$history_depth(hist){
return cljs.core.count(new cljs.core.Keyword(null,"past","past",182249289).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(hist)));
});
/**
 * Returns {:past-count N :future-count N :present-shape-count N} for debugging.
 */
tldraw.state.history_summary = (function tldraw$state$history_summary(hist){
var h = cljs.core.deref(hist);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"past-count","past-count",-1932676317),cljs.core.count(new cljs.core.Keyword(null,"past","past",182249289).cljs$core$IFn$_invoke$arity$1(h)),new cljs.core.Keyword(null,"future-count","future-count",-150873523),cljs.core.count(new cljs.core.Keyword(null,"future","future",1877842724).cljs$core$IFn$_invoke$arity$1(h)),new cljs.core.Keyword(null,"present-shape-count","present-shape-count",1078367886),cljs.core.count(new cljs.core.Keyword(null,"shapes","shapes",1897594879).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"present","present",-1224645465).cljs$core$IFn$_invoke$arity$1(h)))], null);
});

//# sourceMappingURL=tldraw.state.js.map
