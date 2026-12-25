import { financeOs } from "./finance-os";
import { ominiSafety } from "./ominisafety";
import { omniChat } from "./omnichat";
import { sintegraPro } from "./sintegrapro";

export type { Project, ProjectShot } from "./types";

export const projects = [ominiSafety, financeOs, sintegraPro, omniChat];
