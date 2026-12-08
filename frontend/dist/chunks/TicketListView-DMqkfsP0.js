import { A as e, B as t, C as n, D as r, E as i, F as a, I as o, L as s, N as c, O as l, P as u, T as d, V as f, _ as p, b as m, c as h, d as g, f as _, g as v, h as y, i as b, j as x, k as S, l as C, m as w, n as T, o as E, p as D, t as O, u as k, v as A, w as j, y as M } from "./useTicketsScope-DnwTqoUk.js";
// src/components/TicketList.vue
var N = {
	key: 0,
	class: "empty-state"
}, P = { class: "empty-text" }, F = {
	key: 1,
	class: "tickets-list"
}, I = { class: "ticket-content" }, L = { class: "ticket-header" }, R = { class: "ticket-title" }, z = { class: "ticket-actions" }, B = [
	"disabled",
	"title",
	"onClick"
], V = {
	key: 0,
	class: "ticket-text"
}, H = { class: "ticket-footer" }, ee = { class: "ticket-meta" }, te = {
	key: 0,
	class: "meta-item"
}, ne = { class: "meta-label" }, re = { class: "meta-value" }, ie = {
	key: 1,
	class: "meta-item"
}, ae = { class: "meta-label" }, oe = { class: "meta-value" }, se = {
	key: 2,
	class: "meta-item"
}, ce = { class: "meta-label" }, le = { class: "meta-value" }, U = {
	key: 3,
	class: "meta-item"
}, ue = { class: "meta-label" }, de = { class: "meta-value" }, fe = {
	key: 4,
	class: "meta-item"
}, pe = { class: "meta-label" }, me = { class: "meta-value" }, he = {
	key: 5,
	class: "meta-item"
}, ge = { class: "meta-label" }, _e = { class: "meta-value" }, ve = { class: "ticket-dates" }, ye = {
	key: 0,
	class: "ticket-date"
}, be = { class: "meta-label" }, xe = {
	key: 1,
	class: "ticket-date"
}, Se = { class: "meta-label" }, Ce = { class: "tickets-count footer-count" }, we = { class: "modal-content" }, Te = { class: "box" }, Ee = { class: "text" }, De = { class: "has-text-right" }, W = /*#__PURE__*/ T({
	__name: "TicketList",
	props: {
		tickets: {
			type: Array,
			required: !0
		},
		productions: {
			type: Array,
			required: !0
		},
		people: {
			type: Array,
			required: !0
		},
		deletingTicketId: {
			type: String,
			default: null
		}
	},
	emits: ["delete"],
	setup(t, { emit: d }) {
		let b = t, S = d, { t: T } = M(), E = j(() => {
			let e = {};
			for (let t of b.productions) e[t.id] = t.name;
			return e;
		}), D = j(() => {
			let e = {};
			for (let t of b.people) e[t.id] = t.full_name;
			return e;
		}), O = u(!1), W = u(null), G = (e) => {
			W.value = e, O.value = !0;
		}, K = () => {
			O.value = !1, W.value = null;
		}, q = () => {
			let e = W.value;
			O.value = !1, W.value = null, e && S("delete", e);
		}, J = (e) => {
			if (!e) return "";
			let t = e.toLowerCase();
			return t === "open" ? "is-open" : t === "on hold" ? "is-on-hold" : t === "closed" ? "is-closed" : "";
		}, Y = (e) => {
			if (!e) return "";
			let t = {
				open: "tickets.status.open",
				"on hold": "tickets.status.on_hold",
				closed: "tickets.status.closed"
			}[e.toLowerCase()];
			return t ? T(t) : e;
		}, X = (e) => {
			if (!e) return "";
			try {
				return new Date(e).toLocaleDateString(void 0, {
					year: "numeric",
					month: "short",
					day: "numeric",
					hour: "2-digit",
					minute: "2-digit"
				});
			} catch {
				return e;
			}
		}, Z = (e) => e ? `${e.substring(0, 8)}…` : "", Q = (e) => e && E.value[e] || Z(e), $ = (e) => e && D.value[e] || Z(e);
		return (u, d) => (c(), r(n, null, [t.tickets.length === 0 ? (c(), r("div", N, [e(s(w), {
			size: 48,
			class: "empty-icon"
		}), l("p", P, o(s(T)("tickets.no_tickets")), 1)])) : (c(), r("div", F, [(c(!0), r(n, null, a(t.tickets, (n) => (c(), r("article", {
			key: n.id,
			class: "ticket-card"
		}, [l("div", I, [
			l("div", L, [l("h3", R, o(n.title || s(T)("tickets.untitled")), 1), l("div", z, [
				l("span", { class: x(["tag ticket-status-tag", J(n.status)]) }, o(Y(n.status)), 3),
				e(s(m), {
					class: "icon-button",
					to: {
						name: "detail",
						params: { ticketId: n.id }
					},
					title: s(T)("main.edit")
				}, {
					default: f(() => [e(s(_), { size: 16 })]),
					_: 1
				}, 8, ["to", "title"]),
				l("button", {
					type: "button",
					class: x(["icon-button is-danger", { "is-loading": t.deletingTicketId === n.id }]),
					disabled: t.deletingTicketId === n.id,
					title: s(T)("main.delete"),
					onClick: (e) => G(n)
				}, [e(s(y), { size: 16 })], 10, B)
			])]),
			n.text ? (c(), r("p", V, o(n.text), 1)) : i("", !0),
			l("div", H, [l("div", ee, [
				n.task_id ? (c(), r("span", te, [
					e(s(k), {
						size: 16,
						class: "meta-icon"
					}),
					l("span", ne, o(s(T)("tickets.fields.task")), 1),
					l("span", re, o(Z(n.task_id)), 1)
				])) : i("", !0),
				n.person_id ? (c(), r("span", ie, [
					e(s(A), {
						size: 16,
						class: "meta-icon"
					}),
					l("span", ae, o(s(T)("tickets.fields.created_by")), 1),
					l("span", oe, o($(n.person_id)), 1)
				])) : i("", !0),
				n.assignee_id ? (c(), r("span", se, [
					e(s(p), {
						size: 16,
						class: "meta-icon"
					}),
					l("span", ce, o(s(T)("tickets.fields.assigned_to")), 1),
					l("span", le, o($(n.assignee_id)), 1)
				])) : i("", !0),
				n.project_id ? (c(), r("span", U, [
					e(s(g), {
						size: 16,
						class: "meta-icon"
					}),
					l("span", ue, o(s(T)("tickets.fields.production")), 1),
					l("span", de, o(Q(n.project_id)), 1)
				])) : i("", !0),
				n.episode_name || n.episode_id ? (c(), r("span", fe, [
					e(s(v), {
						size: 16,
						class: "meta-icon"
					}),
					l("span", pe, o(s(T)("tickets.fields.episode")), 1),
					l("span", me, o(n.episode_name || Z(n.episode_id)), 1)
				])) : i("", !0),
				n.sequence_name ? (c(), r("span", he, [
					e(s(k), {
						size: 16,
						class: "meta-icon"
					}),
					l("span", ge, o(s(T)("tickets.fields.sequence")), 1),
					l("span", _e, o(n.sequence_name), 1)
				])) : i("", !0)
			]), l("div", ve, [n.created_at ? (c(), r("div", ye, [
				e(s(C), {
					size: 16,
					class: "meta-icon"
				}),
				l("span", be, o(s(T)("tickets.fields.created")), 1),
				l("span", null, o(X(n.created_at)), 1)
			])) : i("", !0), n.updated_at ? (c(), r("div", xe, [
				e(s(h), {
					size: 16,
					class: "meta-icon"
				}),
				l("span", Se, o(s(T)("tickets.fields.updated")), 1),
				l("span", null, o(X(n.updated_at)), 1)
			])) : i("", !0)])])
		])]))), 128)), l("p", Ce, o(s(T)("tickets.count", t.tickets.length)), 1)])), l("div", { class: x(["modal delete-modal", { "is-active": O.value }]) }, [l("div", {
			class: "modal-background",
			onClick: K
		}), l("div", we, [l("div", Te, [l("p", Ee, o(s(T)("tickets.delete.confirm_message")), 1), l("p", De, [l("button", {
			type: "button",
			class: "button is-danger",
			onClick: q
		}, o(s(T)("tickets.delete.confirm")), 1), l("button", {
			type: "button",
			class: "button is-link",
			onClick: K
		}, o(s(T)("tickets.delete.cancel")), 1)])])])], 2)], 64));
	}
}, [["__scopeId", "data-v-39d5cded"]]), G = { class: "tickets-plugin" }, K = { class: "tickets-header" }, q = { class: "header-content" }, J = { class: "tickets-title" }, Y = {
	key: 0,
	class: "tickets-count"
}, X = { key: 0 }, Z = { class: "icon is-small" }, Q = {
	key: 0,
	class: "has-text-centered mt2"
}, $ = {
	key: 1,
	class: "has-text-centered mt2"
}, Oe = { class: "tag is-danger" }, ke = /*#__PURE__*/ T({
	__name: "TicketListView",
	setup(n) {
		let { t: a } = M(), p = b(), { openProductions: h, people: g, episodeNameById: _, ensureHostCatalogs: v, loadEpisodes: y, getCachedTask: x, loadTask: C } = E(), { productionId: w, episodeId: T } = O(), k = u([]), A = u(!0), N = u(!1), P = u(null), F = u({}), I = j(() => !w.value), L = j(() => k.value.filter((e) => !(w.value && e.project_id !== w.value || T.value && e.episode_id !== T.value)).sort((e, t) => {
			let n = e.created_at ? Date.parse(e.created_at) : 0;
			return (t.created_at ? Date.parse(t.created_at) : 0) - n;
		})), R = j(() => L.value.map((e) => {
			let t = e.task_id ? F.value[e.task_id] : null;
			return {
				...e,
				episode_name: e.episode_id && _.value[e.episode_id] || t?.episode_name || null,
				sequence_name: t?.sequence_name || null
			};
		})), z = (e) => {
			if (!e) return {
				episode_name: null,
				sequence_name: null
			};
			let t = e.sequence?.name || (e.entity_type?.name === "Sequence" ? e.entity?.name : null) || e.sequence_name || null;
			return {
				episode_name: e.episode?.name || e.episode_name || null,
				sequence_name: t
			};
		}, B = async (e) => {
			if (!Array.isArray(e) || e.length === 0) {
				F.value = {};
				return;
			}
			await y();
			let t = { ...F.value }, n = [...new Set(e.map((e) => e.task_id).filter(Boolean))];
			await Promise.all(n.map(async (e) => {
				if (!t[e]) try {
					let n = x(e), r = n?.sequence || n?.episode || n?.sequence_name ? n : await C(e);
					t[e] = z(r);
				} catch (n) {
					console.error("Error resolving task context:", e, n), t[e] = {
						episode_name: null,
						sequence_name: null
					};
				}
			})), F.value = t;
		}, V = async () => {
			A.value = !0, N.value = !1;
			try {
				await v();
				let e = await p.fetchTickets(w.value, T.value);
				if (!Array.isArray(e)) throw Error(e?.message || "Unexpected tickets response");
				k.value = e, await B(k.value);
			} catch (e) {
				console.error("Error fetching tickets:", e), N.value = !0, k.value = [], F.value = {};
			} finally {
				A.value = !1;
			}
		}, H = async (e) => {
			P.value = e.id;
			try {
				await p.deleteTicket(e.id), k.value = k.value.filter((t) => t.id !== e.id);
			} catch (e) {
				console.error("Error deleting ticket:", e);
			} finally {
				P.value = null;
			}
		};
		return t([w, T], () => {
			V();
		}, { immediate: !0 }), (t, n) => (c(), r("div", G, [l("div", K, [l("div", q, [l("div", null, [l("h1", J, o(s(a)("tickets.title")), 1), !A.value && !N.value ? (c(), r("p", Y, [S(o(s(a)("tickets.count", L.value.length)) + " ", 1), I.value ? (c(), r("span", X, o(s(a)("tickets.all_productions")), 1)) : i("", !0)])) : i("", !0)]), e(s(m), {
			class: "button",
			to: { name: "new" }
		}, {
			default: f(() => [l("span", Z, [e(s(D), { size: 16 })]), l("span", null, o(s(a)("tickets.create.submit")), 1)]),
			_: 1
		})])]), A.value ? (c(), r("p", Q, o(s(a)("main.loading")), 1)) : N.value ? (c(), r("p", $, [l("span", Oe, o(s(a)("main.loading_error")), 1)])) : (c(), d(W, {
			key: 2,
			tickets: R.value,
			productions: s(h),
			people: s(g),
			"deleting-ticket-id": P.value,
			onDelete: H
		}, null, 8, [
			"tickets",
			"productions",
			"people",
			"deleting-ticket-id"
		]))]));
	}
}, [["__scopeId", "data-v-6d8dc82a"]]);
export { ke as default };

//# sourceMappingURL=TicketListView-DMqkfsP0.js.map