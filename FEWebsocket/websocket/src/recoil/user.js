import { atom } from "recoil";

export const userState = atom({
  key: "userState",
  default: null, // ban đầu chưa có user
});
