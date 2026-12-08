import { A as e, B as t, C as n, D as r, E as i, F as a, H as o, I as s, L as c, M as l, N as u, O as d, P as f, R as p, S as m, U as h, V as g, a as _, b as v, i as y, j as b, k as ee, n as x, o as te, r as S, s as C, t as w, w as T, x as ne, y as re, z as E } from "./useTicketsScope-DnwTqoUk.js";
// src/components/TaskSelector.vue
var ie = { class: "task-selector" }, D = {
	key: 0,
	class: "page-subtitle"
}, ae = { class: "field" }, oe = { class: "label" }, se = { class: "control" }, O = { class: "select is-fullwidth" }, ce = ["disabled"], k = { value: "" }, A = ["value"], j = { class: "field" }, M = { class: "label" }, N = { class: "control" }, P = { class: "select is-fullwidth" }, le = ["disabled"], ue = { value: "" }, de = ["value"], fe = {
	key: 0,
	class: "field"
}, pe = { class: "label" }, me = { class: "control" }, he = { class: "select is-fullwidth" }, ge = ["disabled"], _e = { value: "" }, ve = ["value"], ye = {
	key: 0,
	class: "field"
}, be = { class: "label" }, xe = { class: "control" }, Se = { class: "select is-fullwidth" }, Ce = ["disabled"], we = { value: "" }, Te = ["value"], Ee = {
	key: 1,
	class: "field"
}, De = { class: "label" }, Oe = { class: "control" }, ke = { class: "select is-fullwidth" }, Ae = ["disabled"], je = { value: "" }, Me = ["value"], Ne = {
	key: 2,
	class: "field"
}, Pe = { class: "label" }, Fe = { class: "control" }, Ie = { class: "select is-fullwidth" }, Le = ["disabled"], Re = { value: "" }, ze = ["value"], Be = {
	key: 0,
	class: "field"
}, Ve = { class: "label" }, He = { class: "control" }, Ue = { class: "select is-fullwidth" }, We = ["disabled"], Ge = { value: "" }, Ke = ["value"], qe = {
	key: 1,
	class: "field"
}, Je = { class: "label" }, Ye = { class: "control" }, Xe = { class: "select is-fullwidth" }, Ze = ["disabled"], Qe = { value: "" }, $e = ["value"], et = {
	key: 3,
	class: "field"
}, tt = { class: "label" }, nt = { class: "control" }, rt = { class: "select is-fullwidth" }, it = ["disabled"], at = { value: "" }, ot = ["value"], st = {
	key: 0,
	class: "field"
}, ct = { class: "label" }, lt = { class: "control" }, ut = { class: "select is-fullwidth" }, dt = ["disabled"], ft = { value: "" }, pt = ["value"], mt = {
	key: 1,
	class: "field"
}, ht = { class: "label" }, gt = { class: "control" }, _t = { class: "select is-fullwidth" }, vt = ["disabled"], yt = { value: "" }, bt = ["value"], xt = {
	key: 5,
	class: "field"
}, St = { class: "label" }, Ct = { class: "control" }, wt = { class: "select is-fullwidth" }, Tt = ["disabled"], Et = { value: "" }, Dt = ["value"], F = /*#__PURE__*/ x({
	__name: "TaskSelector",
	props: {
		projectId: {
			type: String,
			default: null
		},
		taskId: {
			type: String,
			default: null
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:taskId"],
	setup(e, { emit: l }) {
		let m = e, h = l, { t: g } = re(), v = ne(), y = te(), b = (e, t) => {
			t?.id && (e.value.some((e) => e.id === t.id) || (e.value = [...e.value, t]));
		}, ee = (e) => {
			let t = e.entity, n = e.entity_type?.name || e.entity_type_name || "";
			e.episode && b(L, {
				id: e.episode.id,
				name: e.episode.name
			}), e.sequence && b(I, {
				...e.sequence,
				parent_id: e.sequence.parent_id || e.episode?.id || e.episode_id || null,
				episode_id: e.episode?.id || e.sequence.episode_id || null
			}), t?.id && (n === "Asset" ? (b(E, {
				id: t.id,
				name: t.name,
				entity_type_id: t.entity_type_id || e.entity_type?.id
			}), e.entity_type?.id && b(w, {
				id: e.entity_type.id,
				name: e.entity_type.name || "Asset"
			})) : n === "Shot" ? b(F, {
				...t,
				sequence_id: e.sequence?.id || t.parent_id,
				parent_id: t.parent_id || e.sequence?.id
			}) : n === "Sequence" ? b(I, {
				...t,
				parent_id: t.parent_id || e.episode?.id || null,
				episode_id: e.episode?.id || t.parent_id || null
			}) : n === "Episode" ? b(L, {
				id: t.id,
				name: t.name
			}) : n === "Edit" && b(R, {
				...t,
				episode_id: e.episode?.id || t.parent_id,
				parent_id: t.parent_id || e.episode?.id
			}));
		}, x = f(null), C = f({}), w = f([]), E = f([]), F = f([]), I = f([]), L = f([]), R = f([]), z = f([]), B = f(""), V = f(""), H = f(""), U = f(""), W = f(""), G = f(""), K = f(!1), q = f(!1), J = f(!1), Y = f(!1), X = T(() => x.value?.production_type === "tvshow"), Ot = T(() => {
			let e = [
				{
					label: g("custom_actions.entity_types.asset"),
					value: "Asset"
				},
				{
					label: g("custom_actions.entity_types.shot"),
					value: "Shot"
				},
				{
					label: g("custom_actions.entity_types.sequence"),
					value: "Sequence"
				},
				{
					label: g("custom_actions.entity_types.edit"),
					value: "Edit"
				}
			];
			return X.value && e.splice(3, 0, {
				label: g("custom_actions.entity_types.episode"),
				value: "Episode"
			}), e;
		}), Z = (e) => [...e].sort((e, t) => e.label.localeCompare(t.label)), kt = T(() => Z(w.value.map((e) => ({
			label: e.name,
			value: e.id
		})))), Q = T(() => Z(L.value.map((e) => ({
			label: e.name,
			value: e.id
		})))), At = T(() => {
			let e = I.value;
			return X.value && H.value && (e = e.filter((e) => _(e) === H.value)), Z(e.map((e) => ({
				label: e.name,
				value: e.id
			})));
		}), jt = T(() => {
			let e = E.value;
			return V.value && (e = e.filter((e) => e.entity_type_id === V.value)), Z(e.map((e) => ({
				label: e.name,
				value: e.id
			})));
		}), Mt = T(() => {
			let e = F.value;
			return U.value && (e = e.filter((e) => e.sequence_id === U.value || e.parent_id === U.value)), Z(e.map((e) => ({
				label: e.name,
				value: e.id
			})));
		}), Nt = T(() => {
			let e = R.value;
			return X.value && H.value && (e = e.filter((e) => e.episode_id === H.value || e.parent_id === H.value)), Z(e.map((e) => ({
				label: e.name,
				value: e.id
			})));
		}), Pt = T(() => z.value.map((e) => ({
			label: e.task_type_name || e.task_type?.name || (e.task_type_id ? C.value[e.task_type_id] : null) || e.id.slice(0, 8),
			value: e.id
		}))), Ft = (e) => {
			w.value = e.assetTypes, E.value = e.assets, F.value = e.shots, I.value = e.sequences, L.value = e.episodes, R.value = e.edits;
		}, It = () => {
			B.value = "", V.value = "", H.value = "", U.value = "", W.value = "", G.value = "", w.value = [], E.value = [], F.value = [], I.value = [], L.value = [], R.value = [], z.value = [];
		}, $ = (e) => {
			e <= 1 && (V.value = "", H.value = ""), e <= 2 && (U.value = ""), e <= 3 && (W.value = ""), e <= 4 && (G.value = "", z.value = []);
		}, Lt = async () => {
			if (m.projectId) {
				q.value = !0;
				try {
					Ft(await y.loadEntityCatalogs(m.projectId));
				} catch (e) {
					console.error("Error fetching entity data:", e);
				} finally {
					q.value = !1;
				}
			}
		}, Rt = async (e) => {
			if (e && m.projectId) try {
				let t = await y.loadTask(e), n = t.entity_id || t.entity?.id;
				if (!n) return;
				let r = t.entity_type?.name || t.entity_type_name || "", i = await y.loadEntityCatalogs(m.projectId);
				if (Ft(i), ee(t), r === "Asset") B.value = "Asset", V.value = t.entity?.entity_type_id || t.entity_type?.id || "", W.value = n;
				else if (r === "Shot") B.value = "Shot", X.value && (H.value = t.episode?.id || S(t.episode_id) || S(v.params.episode_id) || ""), U.value = t.sequence?.id || t.entity?.parent_id || "", W.value = n;
				else if (r === "Sequence") B.value = "Sequence", X.value && (H.value = t.entity?.parent_id || t.episode?.id || S(t.episode_id) || S(v.params.episode_id) || ""), W.value = n;
				else if (r === "Episode") B.value = "Episode", W.value = n;
				else if (r === "Edit") B.value = "Edit", X.value && (H.value = t.episode?.id || t.entity?.parent_id || S(t.episode_id) || S(v.params.episode_id) || ""), W.value = n;
				else {
					let e = i.assets.find((e) => e.id === n), t = i.shots.find((e) => e.id === n), r = I.value.find((e) => e.id === n), a = L.value.find((e) => e.id === n), o = R.value.find((e) => e.id === n);
					if (e) B.value = "Asset", V.value = e.entity_type_id || "", W.value = e.id;
					else if (t) {
						B.value = "Shot";
						let e = I.value.find((e) => e.id === (t.sequence_id || t.parent_id));
						X.value && (H.value = _(e) || S(v.params.episode_id) || ""), U.value = t.sequence_id || t.parent_id || "", W.value = t.id;
					} else r ? (B.value = "Sequence", X.value && (H.value = _(r) || S(v.params.episode_id) || ""), W.value = r.id) : a ? (B.value = "Episode", W.value = a.id) : o && (B.value = "Edit", X.value && (H.value = o.episode_id || o.parent_id || ""), W.value = o.id);
				}
				let a = [];
				try {
					a = await y.loadTasksForEntity(n);
				} catch (e) {
					console.error("Error loading tasks for entity:", e);
				}
				Array.isArray(a) || (a = []), a.some((t) => t.id === e) || (a = [...a, {
					id: e,
					task_type_id: t.task_type_id,
					task_type_name: t.task_type?.name || t.task_type_name,
					task_type: t.task_type
				}]), z.value = a, G.value = e;
			} catch (e) {
				console.error("Error initializing from task:", e);
			}
		};
		return t(() => m.projectId, async (e) => {
			if (Y.value = !0, It(), x.value = null, C.value = {}, !e) Y.value = !1, h("update:taskId", null);
			else {
				K.value = !0;
				try {
					x.value = await y.ensureProduction(e);
					let t = {};
					for (let n of y.taskTypesFor(e)) t[n.id] = n.name;
					C.value = t, m.taskId && x.value && await Rt(m.taskId);
				} catch (e) {
					console.error("Error loading project catalogs:", e);
				}
				Y.value = !1, K.value = !1, h("update:taskId", G.value || null);
			}
		}, { immediate: !0 }), t(() => m.taskId, async (e, t) => {
			if (m.projectId && x.value && !K.value && e !== t && e !== G.value && e) {
				Y.value = !0;
				try {
					await Rt(e);
				} finally {
					Y.value = !1, h("update:taskId", G.value || null);
				}
			}
		}), t(B, async (e) => {
			if (Y.value || ($(1), !e)) return;
			await Lt();
			let t = S(v.params.episode_id);
			X.value && t && [
				"Shot",
				"Sequence",
				"Edit"
			].includes(e) && !H.value && (H.value = t);
		}), t(V, () => {
			Y.value || $(3);
		}), t(H, () => {
			Y.value || $(2);
		}), t(U, () => {
			Y.value || $(3);
		}), t(W, async (e) => {
			if (!Y.value && (G.value = "", z.value = [], e)) {
				J.value = !0;
				try {
					z.value = await y.loadTasksForEntity(e);
				} catch (e) {
					console.error("Error fetching tasks:", e);
				} finally {
					J.value = !1;
				}
			}
		}), t(G, (e) => {
			Y.value || h("update:taskId", e || null);
		}), (t, l) => (u(), r("div", ie, [e.projectId ? x.value || K.value ? (u(), r(n, { key: 1 }, [
			d("div", ae, [d("label", oe, s(c(g)("custom_actions.fields.entity_type")), 1), d("p", se, [d("span", O, [o(d("select", {
				"onUpdate:modelValue": l[0] || (l[0] = (e) => B.value = e),
				disabled: e.disabled || K.value
			}, [d("option", k, s(c(g)("tickets.create.entity_type_placeholder")), 1), (u(!0), r(n, null, a(Ot.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, A))), 128))], 8, ce), [[p, B.value]])])])]),
			B.value === "Asset" ? (u(), r(n, { key: 0 }, [d("div", j, [d("label", M, s(c(g)("entities.build_filter.asset_type")), 1), d("p", N, [d("span", P, [o(d("select", {
				"onUpdate:modelValue": l[1] || (l[1] = (e) => V.value = e),
				disabled: e.disabled || q.value
			}, [d("option", ue, s(c(g)("library.select_asset_type")), 1), (u(!0), r(n, null, a(kt.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, de))), 128))], 8, le), [[p, V.value]])])])]), V.value ? (u(), r("div", fe, [d("label", pe, s(c(g)("custom_actions.entity_types.asset")), 1), d("p", me, [d("span", he, [o(d("select", {
				"onUpdate:modelValue": l[2] || (l[2] = (e) => W.value = e),
				disabled: e.disabled
			}, [d("option", _e, s(c(g)("tickets.create.entity_placeholder")), 1), (u(!0), r(n, null, a(jt.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, ve))), 128))], 8, ge), [[p, W.value]])])])])) : i("", !0)], 64)) : i("", !0),
			B.value === "Shot" ? (u(), r(n, { key: 1 }, [
				X.value ? (u(), r("div", ye, [d("label", be, s(c(g)("custom_actions.entity_types.episode")), 1), d("p", xe, [d("span", Se, [o(d("select", {
					"onUpdate:modelValue": l[3] || (l[3] = (e) => H.value = e),
					disabled: e.disabled || q.value
				}, [d("option", we, s(c(g)("tickets.create.episode_placeholder")), 1), (u(!0), r(n, null, a(Q.value, (e) => (u(), r("option", {
					key: e.value,
					value: e.value
				}, s(e.label), 9, Te))), 128))], 8, Ce), [[p, H.value]])])])])) : i("", !0),
				!X.value || H.value ? (u(), r("div", Ee, [d("label", De, s(c(g)("custom_actions.entity_types.sequence")), 1), d("p", Oe, [d("span", ke, [o(d("select", {
					"onUpdate:modelValue": l[4] || (l[4] = (e) => U.value = e),
					disabled: e.disabled
				}, [d("option", je, s(c(g)("tickets.create.sequence_placeholder")), 1), (u(!0), r(n, null, a(At.value, (e) => (u(), r("option", {
					key: e.value,
					value: e.value
				}, s(e.label), 9, Me))), 128))], 8, Ae), [[p, U.value]])])])])) : i("", !0),
				U.value ? (u(), r("div", Ne, [d("label", Pe, s(c(g)("custom_actions.entity_types.shot")), 1), d("p", Fe, [d("span", Ie, [o(d("select", {
					"onUpdate:modelValue": l[5] || (l[5] = (e) => W.value = e),
					disabled: e.disabled
				}, [d("option", Re, s(c(g)("tickets.create.entity_placeholder")), 1), (u(!0), r(n, null, a(Mt.value, (e) => (u(), r("option", {
					key: e.value,
					value: e.value
				}, s(e.label), 9, ze))), 128))], 8, Le), [[p, W.value]])])])])) : i("", !0)
			], 64)) : i("", !0),
			B.value === "Sequence" ? (u(), r(n, { key: 2 }, [X.value ? (u(), r("div", Be, [d("label", Ve, s(c(g)("custom_actions.entity_types.episode")), 1), d("p", He, [d("span", Ue, [o(d("select", {
				"onUpdate:modelValue": l[6] || (l[6] = (e) => H.value = e),
				disabled: e.disabled || q.value
			}, [d("option", Ge, s(c(g)("tickets.create.episode_placeholder")), 1), (u(!0), r(n, null, a(Q.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, Ke))), 128))], 8, We), [[p, H.value]])])])])) : i("", !0), !X.value || H.value ? (u(), r("div", qe, [d("label", Je, s(c(g)("custom_actions.entity_types.sequence")), 1), d("p", Ye, [d("span", Xe, [o(d("select", {
				"onUpdate:modelValue": l[7] || (l[7] = (e) => W.value = e),
				disabled: e.disabled
			}, [d("option", Qe, s(c(g)("tickets.create.entity_placeholder")), 1), (u(!0), r(n, null, a(At.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, $e))), 128))], 8, Ze), [[p, W.value]])])])])) : i("", !0)], 64)) : i("", !0),
			B.value === "Episode" ? (u(), r("div", et, [d("label", tt, s(c(g)("custom_actions.entity_types.episode")), 1), d("p", nt, [d("span", rt, [o(d("select", {
				"onUpdate:modelValue": l[8] || (l[8] = (e) => W.value = e),
				disabled: e.disabled || q.value
			}, [d("option", at, s(c(g)("tickets.create.episode_placeholder")), 1), (u(!0), r(n, null, a(Q.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, ot))), 128))], 8, it), [[p, W.value]])])])])) : i("", !0),
			B.value === "Edit" ? (u(), r(n, { key: 4 }, [X.value ? (u(), r("div", st, [d("label", ct, s(c(g)("custom_actions.entity_types.episode")), 1), d("p", lt, [d("span", ut, [o(d("select", {
				"onUpdate:modelValue": l[9] || (l[9] = (e) => H.value = e),
				disabled: e.disabled || q.value
			}, [d("option", ft, s(c(g)("tickets.create.episode_placeholder")), 1), (u(!0), r(n, null, a(Q.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, pt))), 128))], 8, dt), [[p, H.value]])])])])) : i("", !0), !X.value || H.value ? (u(), r("div", mt, [d("label", ht, s(c(g)("custom_actions.entity_types.edit")), 1), d("p", gt, [d("span", _t, [o(d("select", {
				"onUpdate:modelValue": l[10] || (l[10] = (e) => W.value = e),
				disabled: e.disabled
			}, [d("option", yt, s(c(g)("tickets.create.entity_placeholder")), 1), (u(!0), r(n, null, a(Nt.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, bt))), 128))], 8, vt), [[p, W.value]])])])])) : i("", !0)], 64)) : i("", !0),
			W.value ? (u(), r("div", xt, [d("label", St, s(c(g)("tickets.create.task")), 1), d("p", Ct, [d("span", wt, [o(d("select", {
				"onUpdate:modelValue": l[11] || (l[11] = (e) => G.value = e),
				disabled: e.disabled || J.value
			}, [d("option", Et, s(c(g)("tickets.create.task_placeholder")), 1), (u(!0), r(n, null, a(Pt.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, Dt))), 128))], 8, Tt), [[p, G.value]])])])])) : i("", !0)
		], 64)) : i("", !0) : (u(), r("p", D, s(c(g)("tickets.create.select_project_first")), 1))]));
	}
}, [["__scopeId", "data-v-ea2427b6"]]), I = { class: "tickets-plugin" }, L = { class: "flexrow page-header" }, R = { class: "title flexrow-item filler" }, z = { class: "icon is-small" }, B = {
	key: 0,
	class: "has-text-centered mt2"
}, V = { class: "field" }, H = {
	class: "label",
	for: "ticket-title"
}, U = { class: "control" }, W = ["placeholder", "disabled"], G = { class: "field" }, K = {
	class: "label",
	for: "ticket-text"
}, q = { class: "control" }, J = ["placeholder", "disabled"], Y = { class: "field" }, X = {
	class: "label",
	for: "ticket-status"
}, Ot = { class: "control" }, Z = { class: "select is-fullwidth" }, kt = ["disabled"], Q = ["value"], At = { class: "field" }, jt = {
	class: "label",
	for: "ticket-project"
}, Mt = { class: "control" }, Nt = { class: "select is-fullwidth" }, Pt = ["disabled"], Ft = { value: null }, It = ["value"], $ = { class: "field" }, Lt = { class: "label" }, Rt = { class: "field" }, zt = {
	class: "label",
	for: "ticket-assignee"
}, Bt = { class: "control" }, Vt = { class: "select is-fullwidth" }, Ht = ["disabled"], Ut = { value: null }, Wt = ["value"], Gt = {
	key: 0,
	class: "error mb1"
}, Kt = { class: "has-text-right" }, qt = ["disabled"], Jt = /*#__PURE__*/ x({
	__name: "TicketDetailView",
	setup(_) {
		let { t: x } = re(), S = ne(), ie = m(), D = y(), { openProductions: ae, people: oe, ensureHostCatalogs: se } = te(), { productionId: O, episodeId: ce } = w(), k = T(() => !!S.meta.isCreateTicket), A = T(() => {
			let e = S.params.ticketId;
			return typeof e == "string" ? e : Array.isArray(e) ? e[0] : "";
		}), j = f(!1), M = f(!1), N = f(null), P = f({
			title: "",
			text: "",
			status: "open",
			project_id: null,
			task_id: null,
			assignee_id: null
		}), le = T(() => [...ae.value].sort((e, t) => e.name.localeCompare(t.name))), ue = T(() => [...oe.value].sort((e, t) => e.full_name.localeCompare(t.full_name))), de = T(() => [
			{
				label: x("tickets.status.open"),
				value: "open"
			},
			{
				label: x("tickets.status.on_hold"),
				value: "on hold"
			},
			{
				label: x("tickets.status.closed"),
				value: "closed"
			}
		]), fe = T(() => k.value ? x("tickets.create.page_title") : x("tickets.create.edit_page_title")), pe = () => {
			P.value = {
				title: "",
				text: "",
				status: "open",
				project_id: O.value,
				task_id: null,
				assignee_id: null
			};
		}, me = async () => {
			if (k.value || !A.value) pe();
			else {
				j.value = !0, N.value = null;
				try {
					let e = await D.getTicket(A.value);
					P.value = {
						title: e.title || "",
						text: e.text || "",
						status: e.status || "open",
						project_id: e.project_id || null,
						task_id: e.task_id || null,
						assignee_id: e.assignee_id || null
					};
				} catch (e) {
					console.error(e), N.value = x("main.loading_error");
				} finally {
					j.value = !1;
				}
			}
		}, he = async () => {
			M.value = !0, N.value = null;
			let e = {
				title: P.value.title,
				text: P.value.text,
				status: P.value.status,
				project_id: P.value.project_id,
				task_id: P.value.task_id,
				assignee_id: P.value.assignee_id,
				episode_id: ce.value
			};
			try {
				if (k.value) await D.createTicket(e);
				else if (A.value) await D.updateTicket(A.value, e);
				else return;
				await ie.push({ name: "list" });
			} catch (e) {
				console.error(e), N.value = x("tickets.save_error");
			} finally {
				M.value = !1;
			}
		};
		return l(async () => {
			await se(), await me();
		}), t(() => [S.name, A.value], () => {
			me();
		}), (t, l) => (u(), r("div", I, [d("div", L, [d("h1", R, s(fe.value), 1), e(c(v), {
			class: "button flexrow-item",
			to: { name: "list" }
		}, {
			default: g(() => [d("span", z, [e(c(C), { size: 16 })]), d("span", null, s(c(x)("tasks.back_to_list")), 1)]),
			_: 1
		})]), j.value ? (u(), r("p", B, s(c(x)("main.loading")), 1)) : (u(), r("form", {
			key: 1,
			class: "ticket-form",
			onSubmit: h(he, ["prevent"])
		}, [
			d("div", V, [d("label", H, s(c(x)("tickets.create.title")), 1), d("p", U, [o(d("input", {
				id: "ticket-title",
				"onUpdate:modelValue": l[0] || (l[0] = (e) => P.value.title = e),
				class: "input",
				required: "",
				placeholder: c(x)("tickets.create.title_placeholder"),
				disabled: M.value
			}, null, 8, W), [[E, P.value.title]])])]),
			d("div", G, [d("label", K, s(c(x)("main.description")), 1), d("p", q, [o(d("textarea", {
				id: "ticket-text",
				"onUpdate:modelValue": l[1] || (l[1] = (e) => P.value.text = e),
				class: "textarea",
				rows: "5",
				placeholder: c(x)("tickets.create.description_placeholder"),
				disabled: M.value
			}, null, 8, J), [[E, P.value.text]])])]),
			d("div", Y, [d("label", X, s(c(x)("main.status")), 1), d("p", Ot, [d("span", Z, [o(d("select", {
				id: "ticket-status",
				"onUpdate:modelValue": l[2] || (l[2] = (e) => P.value.status = e),
				disabled: M.value
			}, [(u(!0), r(n, null, a(de.value, (e) => (u(), r("option", {
				key: e.value,
				value: e.value
			}, s(e.label), 9, Q))), 128))], 8, kt), [[p, P.value.status]])])])]),
			d("div", At, [d("label", jt, s(c(x)("main.production")), 1), d("p", Mt, [d("span", Nt, [o(d("select", {
				id: "ticket-project",
				"onUpdate:modelValue": l[3] || (l[3] = (e) => P.value.project_id = e),
				disabled: M.value || !!c(O)
			}, [d("option", Ft, s(c(x)("library.select_production")), 1), (u(!0), r(n, null, a(le.value, (e) => (u(), r("option", {
				key: e.id,
				value: e.id
			}, s(e.name), 9, It))), 128))], 8, Pt), [[p, P.value.project_id]])])])]),
			d("div", $, [d("label", Lt, s(c(x)("tickets.create.task")), 1), e(F, {
				"project-id": P.value.project_id,
				"task-id": P.value.task_id,
				disabled: M.value,
				"onUpdate:taskId": l[4] || (l[4] = (e) => P.value.task_id = e)
			}, null, 8, [
				"project-id",
				"task-id",
				"disabled"
			])]),
			d("div", Rt, [d("label", zt, s(c(x)("tasks.fields.assignees")), 1), d("p", Bt, [d("span", Vt, [o(d("select", {
				id: "ticket-assignee",
				"onUpdate:modelValue": l[5] || (l[5] = (e) => P.value.assignee_id = e),
				disabled: M.value
			}, [d("option", Ut, s(c(x)("people.select_person")), 1), (u(!0), r(n, null, a(ue.value, (e) => (u(), r("option", {
				key: e.id,
				value: e.id
			}, s(e.full_name), 9, Wt))), 128))], 8, Ht), [[p, P.value.assignee_id]])])])]),
			N.value ? (u(), r("p", Gt, s(N.value), 1)) : i("", !0),
			d("p", Kt, [d("button", {
				type: "submit",
				class: b(["button is-primary", { "is-loading": M.value }]),
				disabled: M.value
			}, s(k.value ? c(x)("tickets.create.submit") : c(x)("main.save")), 11, qt), e(c(v), {
				class: "button is-link",
				to: { name: "list" }
			}, {
				default: g(() => [ee(s(c(x)("main.cancel")), 1)]),
				_: 1
			})])
		], 32))]));
	}
}, [["__scopeId", "data-v-3e0ae7c8"]]);
export { Jt as default };

//# sourceMappingURL=TicketDetailView-D9OTYzUD.js.map