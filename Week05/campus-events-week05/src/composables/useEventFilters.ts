import { computed, ref, type Ref } from "vue";
import type { CampusEvent, Category } from "../types";

// TODO E1 (refactor): move the filtering logic from week 4's EventList.vue here,
// so any page can reuse it. Return { search, category, visible }.
// The test "filters the list with the search box" in EventsPage.test.ts checks it.
export function useEventFilters(events: Ref<CampusEvent[]>) {
  const search = ref("");
  const category = ref<Category | "all">("all");

  const visible = computed(() => {
    const q = search.value.trim().toLowerCase();
    return events.value.filter(e => {
      const inCategory = category.value === "all" || e.category === category.value;
      const matches =
        q === "" || e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q);
      return inCategory && matches;
    });
  });

  return { search, category, visible };
}
