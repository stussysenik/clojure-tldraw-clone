goog.provide('shadow.test');
/**
 * like ct/test-vars-block but more generic
 * groups vars by namespace, executes fixtures
 */
shadow.test.test_vars_grouped_block = (function shadow$test$test_vars_grouped_block(vars){
return cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__50816){
var vec__50818 = p__50816;
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__50818,(0),null);
var vars__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__50818,(1),null);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
return cljs.test.report.call(null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"begin-test-ns","begin-test-ns",-1701237033),new cljs.core.Keyword(null,"ns","ns",441598760),ns], null));
}),(function (){
return cljs.test.block((function (){var env = cljs.test.get_current_env();
var once_fixtures = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"once-fixtures","once-fixtures",1253947167),ns], null));
var each_fixtures = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"each-fixtures","each-fixtures",802243977),ns], null));
var G__50821 = cljs.test.execution_strategy(once_fixtures,each_fixtures);
var G__50821__$1 = (((G__50821 instanceof cljs.core.Keyword))?G__50821.fqn:null);
switch (G__50821__$1) {
case "async":
return cljs.test.wrap_map_fixtures(once_fixtures,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.test.wrap_map_fixtures,each_fixtures),cljs.test.test_var_block),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),cljs.core.meta),vars__$1)], 0)));

break;
case "sync":
var each_fixture_fn = cljs.test.join_fixtures(each_fixtures);
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
var G__50827 = (function (){
var seq__50828 = cljs.core.seq(vars__$1);
var chunk__50829 = null;
var count__50830 = (0);
var i__50831 = (0);
while(true){
if((i__50831 < count__50830)){
var v = chunk__50829.cljs$core$IIndexed$_nth$arity$2(null,i__50831);
var temp__5804__auto___51006 = new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(v));
if(cljs.core.truth_(temp__5804__auto___51006)){
var t_51011 = temp__5804__auto___51006;
var G__50839_51012 = ((function (seq__50828,chunk__50829,count__50830,i__50831,t_51011,temp__5804__auto___51006,v,each_fixture_fn,G__50821,G__50821__$1,env,once_fixtures,each_fixtures,vec__50818,ns,vars__$1){
return (function (){
return cljs.test.run_block(cljs.test.test_var_block_STAR_(v,cljs.test.disable_async(t_51011)));
});})(seq__50828,chunk__50829,count__50830,i__50831,t_51011,temp__5804__auto___51006,v,each_fixture_fn,G__50821,G__50821__$1,env,once_fixtures,each_fixtures,vec__50818,ns,vars__$1))
;
(each_fixture_fn.cljs$core$IFn$_invoke$arity$1 ? each_fixture_fn.cljs$core$IFn$_invoke$arity$1(G__50839_51012) : each_fixture_fn.call(null,G__50839_51012));
} else {
}


var G__51013 = seq__50828;
var G__51014 = chunk__50829;
var G__51015 = count__50830;
var G__51016 = (i__50831 + (1));
seq__50828 = G__51013;
chunk__50829 = G__51014;
count__50830 = G__51015;
i__50831 = G__51016;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__50828);
if(temp__5804__auto__){
var seq__50828__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__50828__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__50828__$1);
var G__51019 = cljs.core.chunk_rest(seq__50828__$1);
var G__51020 = c__5525__auto__;
var G__51021 = cljs.core.count(c__5525__auto__);
var G__51022 = (0);
seq__50828 = G__51019;
chunk__50829 = G__51020;
count__50830 = G__51021;
i__50831 = G__51022;
continue;
} else {
var v = cljs.core.first(seq__50828__$1);
var temp__5804__auto___51024__$1 = new cljs.core.Keyword(null,"test","test",577538877).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(v));
if(cljs.core.truth_(temp__5804__auto___51024__$1)){
var t_51025 = temp__5804__auto___51024__$1;
var G__50843_51026 = ((function (seq__50828,chunk__50829,count__50830,i__50831,t_51025,temp__5804__auto___51024__$1,v,seq__50828__$1,temp__5804__auto__,each_fixture_fn,G__50821,G__50821__$1,env,once_fixtures,each_fixtures,vec__50818,ns,vars__$1){
return (function (){
return cljs.test.run_block(cljs.test.test_var_block_STAR_(v,cljs.test.disable_async(t_51025)));
});})(seq__50828,chunk__50829,count__50830,i__50831,t_51025,temp__5804__auto___51024__$1,v,seq__50828__$1,temp__5804__auto__,each_fixture_fn,G__50821,G__50821__$1,env,once_fixtures,each_fixtures,vec__50818,ns,vars__$1))
;
(each_fixture_fn.cljs$core$IFn$_invoke$arity$1 ? each_fixture_fn.cljs$core$IFn$_invoke$arity$1(G__50843_51026) : each_fixture_fn.call(null,G__50843_51026));
} else {
}


var G__51029 = cljs.core.next(seq__50828__$1);
var G__51030 = null;
var G__51031 = (0);
var G__51033 = (0);
seq__50828 = G__51029;
chunk__50829 = G__51030;
count__50830 = G__51031;
i__50831 = G__51033;
continue;
}
} else {
return null;
}
}
break;
}
});
var fexpr__50826 = cljs.test.join_fixtures(once_fixtures);
return (fexpr__50826.cljs$core$IFn$_invoke$arity$1 ? fexpr__50826.cljs$core$IFn$_invoke$arity$1(G__50827) : fexpr__50826.call(null,G__50827));
})], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__50821__$1)].join('')));

}
})());
}),(function (){
return cljs.test.report.call(null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"end-test-ns","end-test-ns",1620675645),new cljs.core.Keyword(null,"ns","ns",441598760),ns], null));
})], null);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.first,cljs.core.group_by((function (p1__50809_SHARP_){
return new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(p1__50809_SHARP_));
}),vars))], 0));
});
/**
 * Like test-ns, but returns a block for further composition and
 *   later execution.  Does not clear the current env.
 */
shadow.test.test_ns_block = (function shadow$test$test_ns_block(ns){
if((ns instanceof cljs.core.Symbol)){
} else {
throw (new Error("Assert failed: (symbol? ns)"));
}

var map__50872 = shadow.test.env.get_test_ns_info(ns);
var map__50872__$1 = cljs.core.__destructure_map(map__50872);
var test_ns = map__50872__$1;
var vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50872__$1,new cljs.core.Keyword(null,"vars","vars",-2046957217));
if(cljs.core.not(test_ns)){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["Namespace: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)," not found, no tests to run."].join('')], 0));
})], null);
} else {
return shadow.test.test_vars_grouped_block(vars);
}
});
shadow.test.prepare_test_run = (function shadow$test$prepare_test_run(p__50878,vars){
var map__50879 = p__50878;
var map__50879__$1 = cljs.core.__destructure_map(map__50879);
var env = map__50879__$1;
var report_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50879__$1,new cljs.core.Keyword(null,"report-fn","report-fn",-549046115));
var orig_report = cljs.test.report;
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
cljs.test.set_env_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(env,new cljs.core.Keyword("shadow.test","report-fn","shadow.test/report-fn",1075704061),orig_report));

if(cljs.core.truth_(report_fn)){
(cljs.test.report = report_fn);
} else {
}

var seq__50883_51034 = cljs.core.seq(shadow.test.env.get_tests());
var chunk__50885_51035 = null;
var count__50886_51036 = (0);
var i__50887_51037 = (0);
while(true){
if((i__50887_51037 < count__50886_51036)){
var vec__50902_51038 = chunk__50885_51035.cljs$core$IIndexed$_nth$arity$2(null,i__50887_51037);
var test_ns_51039 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__50902_51038,(0),null);
var ns_info_51040 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__50902_51038,(1),null);
var map__50905_51041 = ns_info_51040;
var map__50905_51042__$1 = cljs.core.__destructure_map(map__50905_51041);
var fixtures_51043 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50905_51042__$1,new cljs.core.Keyword(null,"fixtures","fixtures",1009814994));
var temp__5804__auto___51044 = new cljs.core.Keyword(null,"once","once",-262568523).cljs$core$IFn$_invoke$arity$1(fixtures_51043);
if(cljs.core.truth_(temp__5804__auto___51044)){
var fix_51045 = temp__5804__auto___51044;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"once-fixtures","once-fixtures",1253947167)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_51039,fix_51045], 0));
} else {
}

var temp__5804__auto___51046 = new cljs.core.Keyword(null,"each","each",940016129).cljs$core$IFn$_invoke$arity$1(fixtures_51043);
if(cljs.core.truth_(temp__5804__auto___51046)){
var fix_51047 = temp__5804__auto___51046;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"each-fixtures","each-fixtures",802243977)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_51039,fix_51047], 0));
} else {
}


var G__51051 = seq__50883_51034;
var G__51052 = chunk__50885_51035;
var G__51053 = count__50886_51036;
var G__51054 = (i__50887_51037 + (1));
seq__50883_51034 = G__51051;
chunk__50885_51035 = G__51052;
count__50886_51036 = G__51053;
i__50887_51037 = G__51054;
continue;
} else {
var temp__5804__auto___51055 = cljs.core.seq(seq__50883_51034);
if(temp__5804__auto___51055){
var seq__50883_51056__$1 = temp__5804__auto___51055;
if(cljs.core.chunked_seq_QMARK_(seq__50883_51056__$1)){
var c__5525__auto___51060 = cljs.core.chunk_first(seq__50883_51056__$1);
var G__51062 = cljs.core.chunk_rest(seq__50883_51056__$1);
var G__51063 = c__5525__auto___51060;
var G__51064 = cljs.core.count(c__5525__auto___51060);
var G__51065 = (0);
seq__50883_51034 = G__51062;
chunk__50885_51035 = G__51063;
count__50886_51036 = G__51064;
i__50887_51037 = G__51065;
continue;
} else {
var vec__50910_51066 = cljs.core.first(seq__50883_51056__$1);
var test_ns_51067 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__50910_51066,(0),null);
var ns_info_51068 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__50910_51066,(1),null);
var map__50915_51069 = ns_info_51068;
var map__50915_51070__$1 = cljs.core.__destructure_map(map__50915_51069);
var fixtures_51071 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50915_51070__$1,new cljs.core.Keyword(null,"fixtures","fixtures",1009814994));
var temp__5804__auto___51072__$1 = new cljs.core.Keyword(null,"once","once",-262568523).cljs$core$IFn$_invoke$arity$1(fixtures_51071);
if(cljs.core.truth_(temp__5804__auto___51072__$1)){
var fix_51076 = temp__5804__auto___51072__$1;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"once-fixtures","once-fixtures",1253947167)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_51067,fix_51076], 0));
} else {
}

var temp__5804__auto___51078__$1 = new cljs.core.Keyword(null,"each","each",940016129).cljs$core$IFn$_invoke$arity$1(fixtures_51071);
if(cljs.core.truth_(temp__5804__auto___51078__$1)){
var fix_51079 = temp__5804__auto___51078__$1;
cljs.test.update_current_env_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"each-fixtures","each-fixtures",802243977)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([test_ns_51067,fix_51079], 0));
} else {
}


var G__51080 = cljs.core.next(seq__50883_51056__$1);
var G__51081 = null;
var G__51082 = (0);
var G__51083 = (0);
seq__50883_51034 = G__51080;
chunk__50885_51035 = G__51081;
count__50886_51036 = G__51082;
i__50887_51037 = G__51083;
continue;
}
} else {
}
}
break;
}

return cljs.test.report.call(null,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"begin-run-tests","begin-run-tests",309363062),new cljs.core.Keyword(null,"var-count","var-count",-1513152110),cljs.core.count(vars),new cljs.core.Keyword(null,"ns-count","ns-count",-1269070724),cljs.core.count(cljs.core.set(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__50875_SHARP_){
return new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(p1__50875_SHARP_));
}),vars)))], null));
})], null);
});
shadow.test.finish_test_run = (function shadow$test$finish_test_run(block){
if(cljs.core.vector_QMARK_(block)){
} else {
throw (new Error("Assert failed: (vector? block)"));
}

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(block,(function (){
var map__50936 = cljs.test.get_current_env();
var map__50936__$1 = cljs.core.__destructure_map(map__50936);
var env = map__50936__$1;
var report_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50936__$1,new cljs.core.Keyword("shadow.test","report-fn","shadow.test/report-fn",1075704061));
var report_counters = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50936__$1,new cljs.core.Keyword(null,"report-counters","report-counters",-1702609242));
cljs.test.report.call(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(report_counters,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"summary","summary",380847952)));

cljs.test.report.call(null,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(report_counters,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"end-run-tests","end-run-tests",267300563)));

return (cljs.test.report = report_fn);
}));
});
/**
 * tests all vars grouped by namespace, expects seq of test vars, can be obtained from env
 */
shadow.test.run_test_vars = (function shadow$test$run_test_vars(var_args){
var G__50938 = arguments.length;
switch (G__50938) {
case 1:
return shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$1 = (function (test_vars){
return shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$2(cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0(),test_vars);
}));

(shadow.test.run_test_vars.cljs$core$IFn$_invoke$arity$2 = (function (env,vars){
return cljs.test.run_block(shadow.test.finish_test_run(cljs.core.into.cljs$core$IFn$_invoke$arity$2(shadow.test.prepare_test_run(env,vars),shadow.test.test_vars_grouped_block(vars))));
}));

(shadow.test.run_test_vars.cljs$lang$maxFixedArity = 2);

/**
 * test all vars for given namespace symbol
 */
shadow.test.test_ns = (function shadow$test$test_ns(var_args){
var G__50944 = arguments.length;
switch (G__50944) {
case 1:
return shadow.test.test_ns.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.test_ns.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.test.test_ns.cljs$core$IFn$_invoke$arity$1 = (function (ns){
return shadow.test.test_ns.cljs$core$IFn$_invoke$arity$2(cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0(),ns);
}));

(shadow.test.test_ns.cljs$core$IFn$_invoke$arity$2 = (function (env,ns){
var map__50946 = shadow.test.env.get_test_ns_info(ns);
var map__50946__$1 = cljs.core.__destructure_map(map__50946);
var vars = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__50946__$1,new cljs.core.Keyword(null,"vars","vars",-2046957217));
return cljs.test.run_block(shadow.test.finish_test_run(cljs.core.into.cljs$core$IFn$_invoke$arity$2(shadow.test.prepare_test_run(env,vars),shadow.test.test_vars_grouped_block(vars))));
}));

(shadow.test.test_ns.cljs$lang$maxFixedArity = 2);

/**
 * test all vars in specified namespace symbol set
 */
shadow.test.run_tests = (function shadow$test$run_tests(var_args){
var G__50949 = arguments.length;
switch (G__50949) {
case 0:
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.test.run_tests.cljs$core$IFn$_invoke$arity$0 = (function (){
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$1(cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0());
}));

(shadow.test.run_tests.cljs$core$IFn$_invoke$arity$1 = (function (env){
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$2(env,shadow.test.env.get_test_namespaces());
}));

(shadow.test.run_tests.cljs$core$IFn$_invoke$arity$2 = (function (env,namespaces){
if(cljs.core.set_QMARK_(namespaces)){
} else {
throw (new Error("Assert failed: (set? namespaces)"));
}

var vars = cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__50947_SHARP_){
return cljs.core.contains_QMARK_(namespaces,new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(p1__50947_SHARP_)));
}),shadow.test.env.get_test_vars());
return cljs.test.run_block(shadow.test.finish_test_run(cljs.core.into.cljs$core$IFn$_invoke$arity$2(shadow.test.prepare_test_run(env,vars),shadow.test.test_vars_grouped_block(vars))));
}));

(shadow.test.run_tests.cljs$lang$maxFixedArity = 2);

/**
 * Runs all tests in all namespaces; prints results.
 *   Optional argument is a regular expression; only namespaces with
 *   names matching the regular expression (with re-matches) will be
 *   tested.
 */
shadow.test.run_all_tests = (function shadow$test$run_all_tests(var_args){
var G__50974 = arguments.length;
switch (G__50974) {
case 0:
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$0 = (function (){
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$2(cljs.test.empty_env.cljs$core$IFn$_invoke$arity$0(),null);
}));

(shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$1 = (function (env){
return shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$2(env,null);
}));

(shadow.test.run_all_tests.cljs$core$IFn$_invoke$arity$2 = (function (env,re){
return shadow.test.run_tests.cljs$core$IFn$_invoke$arity$2(env,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__50969_SHARP_){
var or__5002__auto__ = (re == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
return cljs.core.re_matches(re,cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__50969_SHARP_));
}
}),shadow.test.env.get_test_namespaces())));
}));

(shadow.test.run_all_tests.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=shadow.test.js.map
