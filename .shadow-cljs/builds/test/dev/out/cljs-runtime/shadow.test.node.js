goog.provide('shadow.test.node');
cljs.test.report.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("cljs.test","default","cljs.test/default",-1581405322),new cljs.core.Keyword(null,"end-run-tests","end-run-tests",267300563)], null),(function (m){
if(cljs.test.successful_QMARK_(m)){
return process.exit((0));
} else {
return process.exit((1));
}
}));
shadow.test.node.reset_test_data_BANG_ = (function shadow$test$node$reset_test_data_BANG_(){
return shadow.test.env.reset_test_data_BANG_(cljs.core.PersistentArrayMap.EMPTY);
});
shadow.test.node.parse_args = (function shadow$test$node$parse_args(args){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (opts,arg){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("--help",arg)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"help","help",-439233446),true);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("--list",arg)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"list","list",765357683),true);
} else {
if(clojure.string.starts_with_QMARK_(arg,"--test=")){
var test_arg = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(arg,(7));
var test_syms = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.symbol,clojure.string.split.cljs$core$IFn$_invoke$arity$2(test_arg,","));
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(opts,new cljs.core.Keyword(null,"test-syms","test-syms",338772208),cljs.core.into,test_syms);
} else {
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["Unknown arg: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arg)].join('')], 0));

return opts;

}
}
}
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"test-syms","test-syms",338772208),cljs.core.PersistentVector.EMPTY], null),args);
});
shadow.test.node.find_matching_test_vars = (function shadow$test$node$find_matching_test_vars(test_syms){
var test_namespaces = cljs.core.set(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.simple_symbol_QMARK_,test_syms));
var test_var_syms = cljs.core.set(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.qualified_symbol_QMARK_,test_syms));
return cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (the_var){
var map__52266 = cljs.core.meta(the_var);
var map__52266__$1 = cljs.core.__destructure_map(map__52266);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52266__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52266__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
return ((cljs.core.contains_QMARK_(test_namespaces,ns)) || (cljs.core.contains_QMARK_(test_var_syms,cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(ns,name))));
}),shadow.test.env.get_test_vars());
});
shadow.test.node.execute_cli = (function shadow$test$node$execute_cli(p__52267){
var map__52268 = p__52267;
var map__52268__$1 = cljs.core.__destructure_map(map__52268);
var opts = map__52268__$1;
var test_syms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52268__$1,new cljs.core.Keyword(null,"test-syms","test-syms",338772208));
var help = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52268__$1,new cljs.core.Keyword(null,"help","help",-439233446));
var list = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52268__$1,new cljs.core.Keyword(null,"list","list",765357683));
var test_env = cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0();
if(cljs.core.truth_(help)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Usage:"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  --list (list known test names)"], 0));

return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  --test=<ns-to-test>,<fqn-symbol-to-test> (run test for namespace or single var, separated by comma)"], 0));
} else {
if(cljs.core.truth_(list)){
var seq__52269 = cljs.core.seq(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.first,shadow.test.env.get_tests()));
var chunk__52270 = null;
var count__52271 = (0);
var i__52272 = (0);
while(true){
if((i__52272 < count__52271)){
var vec__52291 = chunk__52270.cljs$core$IIndexed$_nth$arity$2(null,i__52272);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52291,(0),null);
var ns_info = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52291,(1),null);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Namespace:",ns], 0));

var seq__52294_52310 = cljs.core.seq(new cljs.core.Keyword(null,"vars","vars",-2046957217).cljs$core$IFn$_invoke$arity$1(ns_info));
var chunk__52296_52311 = null;
var count__52297_52312 = (0);
var i__52298_52313 = (0);
while(true){
if((i__52298_52313 < count__52297_52312)){
var var_52314 = chunk__52296_52311.cljs$core$IIndexed$_nth$arity$2(null,i__52298_52313);
var m_52315 = cljs.core.meta(var_52314);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["  ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m_52315)),"/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m_52315))].join('')], 0));


var G__52316 = seq__52294_52310;
var G__52317 = chunk__52296_52311;
var G__52318 = count__52297_52312;
var G__52319 = (i__52298_52313 + (1));
seq__52294_52310 = G__52316;
chunk__52296_52311 = G__52317;
count__52297_52312 = G__52318;
i__52298_52313 = G__52319;
continue;
} else {
var temp__5804__auto___52320 = cljs.core.seq(seq__52294_52310);
if(temp__5804__auto___52320){
var seq__52294_52321__$1 = temp__5804__auto___52320;
if(cljs.core.chunked_seq_QMARK_(seq__52294_52321__$1)){
var c__5525__auto___52322 = cljs.core.chunk_first(seq__52294_52321__$1);
var G__52323 = cljs.core.chunk_rest(seq__52294_52321__$1);
var G__52324 = c__5525__auto___52322;
var G__52325 = cljs.core.count(c__5525__auto___52322);
var G__52326 = (0);
seq__52294_52310 = G__52323;
chunk__52296_52311 = G__52324;
count__52297_52312 = G__52325;
i__52298_52313 = G__52326;
continue;
} else {
var var_52327 = cljs.core.first(seq__52294_52321__$1);
var m_52328 = cljs.core.meta(var_52327);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["  ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m_52328)),"/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m_52328))].join('')], 0));


var G__52329 = cljs.core.next(seq__52294_52321__$1);
var G__52330 = null;
var G__52331 = (0);
var G__52332 = (0);
seq__52294_52310 = G__52329;
chunk__52296_52311 = G__52330;
count__52297_52312 = G__52331;
i__52298_52313 = G__52332;
continue;
}
} else {
}
}
break;
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["---------------------------------"], 0));


var G__52333 = seq__52269;
var G__52334 = chunk__52270;
var G__52335 = count__52271;
var G__52336 = (i__52272 + (1));
seq__52269 = G__52333;
chunk__52270 = G__52334;
count__52271 = G__52335;
i__52272 = G__52336;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__52269);
if(temp__5804__auto__){
var seq__52269__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__52269__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__52269__$1);
var G__52337 = cljs.core.chunk_rest(seq__52269__$1);
var G__52338 = c__5525__auto__;
var G__52339 = cljs.core.count(c__5525__auto__);
var G__52340 = (0);
seq__52269 = G__52337;
chunk__52270 = G__52338;
count__52271 = G__52339;
i__52272 = G__52340;
continue;
} else {
var vec__52300 = cljs.core.first(seq__52269__$1);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52300,(0),null);
var ns_info = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__52300,(1),null);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Namespace:",ns], 0));

var seq__52303_52341 = cljs.core.seq(new cljs.core.Keyword(null,"vars","vars",-2046957217).cljs$core$IFn$_invoke$arity$1(ns_info));
var chunk__52305_52342 = null;
var count__52306_52343 = (0);
var i__52307_52344 = (0);
while(true){
if((i__52307_52344 < count__52306_52343)){
var var_52345 = chunk__52305_52342.cljs$core$IIndexed$_nth$arity$2(null,i__52307_52344);
var m_52346 = cljs.core.meta(var_52345);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["  ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m_52346)),"/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m_52346))].join('')], 0));


var G__52347 = seq__52303_52341;
var G__52348 = chunk__52305_52342;
var G__52349 = count__52306_52343;
var G__52350 = (i__52307_52344 + (1));
seq__52303_52341 = G__52347;
chunk__52305_52342 = G__52348;
count__52306_52343 = G__52349;
i__52307_52344 = G__52350;
continue;
} else {
var temp__5804__auto___52351__$1 = cljs.core.seq(seq__52303_52341);
if(temp__5804__auto___52351__$1){
var seq__52303_52352__$1 = temp__5804__auto___52351__$1;
if(cljs.core.chunked_seq_QMARK_(seq__52303_52352__$1)){
var c__5525__auto___52353 = cljs.core.chunk_first(seq__52303_52352__$1);
var G__52354 = cljs.core.chunk_rest(seq__52303_52352__$1);
var G__52355 = c__5525__auto___52353;
var G__52356 = cljs.core.count(c__5525__auto___52353);
var G__52357 = (0);
seq__52303_52341 = G__52354;
chunk__52305_52342 = G__52355;
count__52306_52343 = G__52356;
i__52307_52344 = G__52357;
continue;
} else {
var var_52358 = cljs.core.first(seq__52303_52352__$1);
var m_52359 = cljs.core.meta(var_52358);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["  ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m_52359)),"/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m_52359))].join('')], 0));


var G__52360 = cljs.core.next(seq__52303_52352__$1);
var G__52361 = null;
var G__52362 = (0);
var G__52363 = (0);
seq__52303_52341 = G__52360;
chunk__52305_52342 = G__52361;
count__52306_52343 = G__52362;
i__52307_52344 = G__52363;
continue;
}
} else {
}
}
break;
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["---------------------------------"], 0));


var G__52364 = cljs.core.next(seq__52269__$1);
var G__52365 = null;
var G__52366 = (0);
var G__52367 = (0);
seq__52269 = G__52364;
chunk__52270 = G__52365;
count__52271 = G__52366;
i__52272 = G__52367;
continue;
}
} else {
return null;
}
}
break;
}
} else {
if(cljs.core.seq(test_syms)){
var test_vars = shadow.test.node.find_matching_test_vars(test_syms);
return shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$2(test_env,test_vars);
} else {
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$2(test_env,null);

}
}
}
});
shadow.test.node.main = (function shadow$test$node$main(var_args){
var args__5732__auto__ = [];
var len__5726__auto___52368 = arguments.length;
var i__5727__auto___52369 = (0);
while(true){
if((i__5727__auto___52369 < len__5726__auto___52368)){
args__5732__auto__.push((arguments[i__5727__auto___52369]));

var G__52370 = (i__5727__auto___52369 + (1));
i__5727__auto___52369 = G__52370;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.test.node.main.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.test.node.main.cljs$core$IFn$_invoke$arity$variadic = (function (args){
shadow.test.node.reset_test_data_BANG_();

if(shadow.test.env.UI_DRIVEN){
return console.log("Waiting for UI ...");
} else {
var opts = shadow.test.node.parse_args(args);
return shadow.test.node.execute_cli(opts);
}
}));

(shadow.test.node.main.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.test.node.main.cljs$lang$applyTo = (function (seq52309){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq52309));
}));


//# sourceMappingURL=shadow.test.node.js.map
