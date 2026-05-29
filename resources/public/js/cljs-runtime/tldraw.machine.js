goog.provide('tldraw.machine');
/**
 * Find the first transition whose guard returns truthy for the event.
 * Guards receive [context event].
 */
tldraw.machine.matching_transition = (function tldraw$machine$matching_transition(transitions,context,event){
if(cljs.core.truth_(transitions)){
return cljs.core.first((function (){var iter__5480__auto__ = (function tldraw$machine$matching_transition_$_iter__52816(s__52817){
return (new cljs.core.LazySeq(null,(function (){
var s__52817__$1 = s__52817;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__52817__$1);
if(temp__5804__auto__){
var s__52817__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__52817__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__52817__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__52819 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__52818 = (0);
while(true){
if((i__52818 < size__5479__auto__)){
var t = cljs.core._nth(c__5478__auto__,i__52818);
if(cljs.core.truth_((function (){var or__5002__auto__ = (new cljs.core.Keyword(null,"guard","guard",-873147811).cljs$core$IFn$_invoke$arity$1(t) == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__52820 = new cljs.core.Keyword(null,"guard","guard",-873147811).cljs$core$IFn$_invoke$arity$1(t);
return (fexpr__52820.cljs$core$IFn$_invoke$arity$2 ? fexpr__52820.cljs$core$IFn$_invoke$arity$2(context,event) : fexpr__52820.call(null,context,event));
}
})())){
cljs.core.chunk_append(b__52819,t);

var G__52822 = (i__52818 + (1));
i__52818 = G__52822;
continue;
} else {
var G__52823 = (i__52818 + (1));
i__52818 = G__52823;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__52819),tldraw$machine$matching_transition_$_iter__52816(cljs.core.chunk_rest(s__52817__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__52819),null);
}
} else {
var t = cljs.core.first(s__52817__$2);
if(cljs.core.truth_((function (){var or__5002__auto__ = (new cljs.core.Keyword(null,"guard","guard",-873147811).cljs$core$IFn$_invoke$arity$1(t) == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__52821 = new cljs.core.Keyword(null,"guard","guard",-873147811).cljs$core$IFn$_invoke$arity$1(t);
return (fexpr__52821.cljs$core$IFn$_invoke$arity$2 ? fexpr__52821.cljs$core$IFn$_invoke$arity$2(context,event) : fexpr__52821.call(null,context,event));
}
})())){
return cljs.core.cons(t,tldraw$machine$matching_transition_$_iter__52816(cljs.core.rest(s__52817__$2)));
} else {
var G__52824 = cljs.core.rest(s__52817__$2);
s__52817__$1 = G__52824;
continue;
}
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(transitions);
})());
} else {
return null;
}
});
/**
 * Run a sequence of action fns against context + event. Returns updated context.
 * Actions are keywords looked up in the action-map, or fns called directly.
 */
tldraw.machine.run_actions = (function tldraw$machine$run_actions(actions,context,event,action_map){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ctx,action){
if((action instanceof cljs.core.Keyword)){
var temp__5802__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(action_map,action);
if(cljs.core.truth_(temp__5802__auto__)){
var handler = temp__5802__auto__;
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(ctx,event) : handler.call(null,ctx,event));
} else {
return ctx;
}
} else {
if(cljs.core.fn_QMARK_(action)){
return (action.cljs$core$IFn$_invoke$arity$2 ? action.cljs$core$IFn$_invoke$arity$2(ctx,event) : action.call(null,ctx,event));
} else {
return ctx;
}
}
}),context,actions);
});
/**
 * Walk the state path [:select :idle] through the machine definition
 * to find the leaf state definition map.
 */
tldraw.machine.get_state_def = (function tldraw$machine$get_state_def(machine,path){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,state_kw){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"states","states",1389013542),state_kw], null));
}),machine,path);
});
/**
 * Run :entry actions for the target state when transitioning.
 */
tldraw.machine.run_entry_actions = (function tldraw$machine$run_entry_actions(machine,path,context,event,action_map){
var state_def = tldraw.machine.get_state_def(machine,path);
var temp__5802__auto__ = new cljs.core.Keyword(null,"entry","entry",505168823).cljs$core$IFn$_invoke$arity$1(state_def);
if(cljs.core.truth_(temp__5802__auto__)){
var entry_actions = temp__5802__auto__;
return tldraw.machine.run_actions(entry_actions,context,event,action_map);
} else {
return context;
}
});
/**
 * Send an event to a state machine. Returns {:machine :state :path :context}.
 * - machine-def: the XState map defining states and transitions
 * - current: {:machine :kw :state :kw :path [:kw ...] :context {...}}
 * - event: {:type :kw ...extra-fields...}
 * - action-map: {:keyword handler-fn} for dispatching action keywords
 * 
 * Pure function — no side effects, no atom mutation.
 */
tldraw.machine.send = (function tldraw$machine$send(machine_def,current,event,action_map){
var path = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(current);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(current)], null);
}
})();
var state_def = tldraw.machine.get_state_def(machine_def,path);
var transitions = new cljs.core.Keyword(null,"on","on",173873944).cljs$core$IFn$_invoke$arity$1(state_def);
var match = tldraw.machine.matching_transition(cljs.core.get.cljs$core$IFn$_invoke$arity$2(transitions,new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(event)),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(current),event);
if(cljs.core.truth_(match)){
var target = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(match);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.last(path);
}
})();
var new_path = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(path),(1)))?cljs.core.PersistentVector.EMPTY:new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.first(path)], null)),target);
var ctx_after_transition = tldraw.machine.run_actions(new cljs.core.Keyword(null,"actions","actions",-812656882).cljs$core$IFn$_invoke$arity$1(match),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(current),event,action_map);
var ctx_after_entry = tldraw.machine.run_entry_actions(machine_def,new_path,ctx_after_transition,event,action_map);
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"machine","machine",-1389886154),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(machine_def),new cljs.core.Keyword(null,"state","state",-1988618099),target,new cljs.core.Keyword(null,"path","path",-188191168),new_path,new cljs.core.Keyword(null,"context","context",-830191113),ctx_after_entry], null);
} else {
return current;
}
});
/**
 * Create the initial state map for a machine definition.
 */
tldraw.machine.initial_state = (function tldraw$machine$initial_state(machine_def){
var initial = new cljs.core.Keyword(null,"initial","initial",1854648214).cljs$core$IFn$_invoke$arity$1(machine_def);
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"machine","machine",-1389886154),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(machine_def),new cljs.core.Keyword(null,"state","state",-1988618099),initial,new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [initial], null),new cljs.core.Keyword(null,"context","context",-830191113),cljs.core.PersistentArrayMap.EMPTY], null);
});

//# sourceMappingURL=tldraw.machine.js.map
