import { useSyncExternalStore } from "react";
const _comments = [
  { id: "c1", street: "Rua das Acácias", author: "Marina", text: "Bem iluminada à noite, muito movimento até umas 22h.", rating: "safe", createdAt: Date.now() - 36e5 },
  { id: "c2", street: "Travessa do Beco", author: "Júlia", text: "Evitem passar sozinhas depois das 19h, muito escura.", rating: "danger", createdAt: Date.now() - 72e5 },
  { id: "c3", street: "Avenida Central", author: "Carla", text: "Tem segurança 24h perto da padaria, ótimo ponto de apoio.", rating: "safe", createdAt: Date.now() - 864e5 },
  { id: "c4", street: "Rua do Parque", author: "Bia", text: "Cuidado, vi alguém estranho seguindo mulheres ontem.", rating: "caution", createdAt: Date.now() - 18e5 }
];
const _zones = [
  { id: "z1", name: "Beco escuro", x: 320, y: 240, radius: 70, level: "danger", reason: "Pouca iluminação, sem movimento" },
  { id: "z2", name: "Viaduto isolado", x: 700, y: 380, radius: 90, level: "danger", reason: "Área isolada, relatos recentes" },
  { id: "z3", name: "Praça vazia", x: 520, y: 600, radius: 80, level: "caution", reason: "Pouco movimento à noite" },
  { id: "z4", name: "Túnel velho", x: 180, y: 720, radius: 65, level: "danger", reason: "Sem iluminação, isolado" }
];
const _contacts = [
  { id: "e1", name: "Polícia Militar", phone: "190", relation: "Emergência", notify: true },
  { id: "e2", name: "Delegacia da Mulher", phone: "180", relation: "Apoio especializado", notify: true }
];
const state = { comments: _comments, zones: _zones, contacts: _contacts, userName: "Convidada" };
const subs = /* @__PURE__ */ new Set();
const emit = () => subs.forEach((f) => f());
const mkId = () => {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  } catch {
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};
const safetyStore = {
  getState: () => state,
  subscribe(cb) {
    subs.add(cb);
    return () => subs.delete(cb);
  },
  addComment(c) {
    state.comments = [{ ...c, id: mkId(), createdAt: Date.now() }, ...state.comments];
    emit();
  },
  addContact(c) {
    state.contacts = [...state.contacts, { ...c, id: mkId() }];
    emit();
  },
  removeContact(id) {
    state.contacts = state.contacts.filter((c) => c.id !== id);
    emit();
  },
  setContactNotify(id, v) {
    state.contacts = state.contacts.map((c) => c.id === id ? { ...c, notify: v } : c);
    emit();
  },
  setUserName(n) {
    state.userName = n;
    emit();
  }
};
function useSafetyStore(sel) {
  return useSyncExternalStore(
    (cb) => safetyStore.subscribe(cb),
    () => sel(state),
    () => sel(state)
  );
}
export {
  safetyStore as s,
  useSafetyStore as u
};
