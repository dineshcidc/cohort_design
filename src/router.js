/* ============================================================================
   ROUTE MATCHING — forty lines instead of a dependency, and this is why

   The hash router this replaces worked. What it did NOT do was protect its own
   ordering. Five parameterised routes were matched by a chain of `if` blocks,
   guarded by a comment in capital letters:

       ⚠️ ORDER MATTERS HERE. Literal segments first, wildcards after, which is
       the one rule a hand-rolled router has to keep for itself.

   A rule kept by a comment is a rule that holds until someone tidies the file.
   Put `/cohorts/:id` above `/cohorts/new` and nothing breaks loudly — the app
   reads "new" as a cohort id and renders "that cohort could not be found",
   which looks like a data problem and is really a routing one.

   ── WHY NOT REACT-ROUTER ────────────────────────────────────────────────
   The old comment said a sixth parameterised path was "the point at which this
   stops being cheaper than a dependency". That named the wrong fix. The cost
   was never the matching — it was the implicit ordering, and a library is not
   required to fix that.

   Three reasons this stayed in-house:

     1  This repo is a DESIGN PROTOTYPE. Which router the production app uses
        is the development team's architectural decision. Shipping one here
        quietly makes that decision on their behalf.
     2  `createHashRouter` + `RouterProvider` + route objects is MORE wiring
        than the function below, in exchange for loaders, nested outlets,
        `<Link>` and navigation blocking — none of which this app uses.
     3  Hash routing has to stay: the prototype is opened from the filesystem
        and served by `vite preview`, where a path route 404s on refresh.

   If production wants a router, it gets one on its own terms. This is not a
   recommendation against routers; it is a recommendation against choosing one
   inside a design file.

   ── HOW ORDERING IS HANDLED NOW ─────────────────────────────────────────
   It is not. Routes are sorted by SPECIFICITY before matching, so the order
   they are written in does not matter:

       /cohorts/new        2 literal segments  ─┐ matched first
       /cohorts/:id/edit   2 literal segments  ─┘
       /cohorts/:id        1 literal segment   ─── matched after

   More literal segments wins, because a literal is a stronger claim on a path
   than a wildcard. Ties keep their written order, which keeps the table
   readable top to bottom.
   ========================================================================= */

/* `:param` captures one segment. `:param?` captures one optional segment, and
   takes the preceding slash with it so `/cohorts/0527-rn` and
   `/cohorts/0527-rn/roster` both match `/cohorts/:id/:tab?`. */
function compile(pattern) {
  const keys = [];
  const segments = pattern.split("/").filter(Boolean);

  const source = segments
    .map((segment) => {
      if (!segment.startsWith(":")) {
        /* Escaped, because a literal segment is data — nobody should have to
           wonder whether a dot in a path is a wildcard. */
        return "/" + segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }
      const optional = segment.endsWith("?");
      keys.push(segment.slice(1, optional ? -1 : undefined));
      return optional ? "(?:/([^/]+))?" : "/([^/]+)";
    })
    .join("");

  return { re: new RegExp("^" + (source || "/") + "$"), keys };
}

/* Literal segments only. A route with more of them is making a more specific
   claim, so it is tried first. */
function specificity(pattern) {
  return pattern.split("/").filter((s) => s && !s.startsWith(":")).length;
}

/* Compiled once per route object. The table is a module constant, so this map
   is populated on first match and never grows again. */
const cache = new WeakMap();

function compiled(route) {
  let entry = cache.get(route);
  if (!entry) {
    entry = compile(route.path);
    cache.set(route, entry);
  }
  return entry;
}

/* Returns `{ route, params }` for the first matching route, or null.

   The sort is stable in every engine this runs on, so equally specific routes
   stay in the order they were written — which is what lets the table be read
   as a list of screens rather than a puzzle about precedence. */
export function matchRoute(path, routes) {
  const ordered = [...routes].sort(
    (a, b) => specificity(b.path) - specificity(a.path),
  );

  for (const route of ordered) {
    const { re, keys } = compiled(route);
    const found = re.exec(path);
    if (!found) continue;

    const params = {};
    keys.forEach((key, i) => {
      params[key] = found[i + 1];
    });
    return { route, params };
  }
  return null;
}
