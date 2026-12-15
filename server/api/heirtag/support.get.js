import { queryCollection } from "@nuxt/content/server";

export default defineEventHandler((event) => queryCollection(event, "heirtag").path("/heirtag/support").first());
