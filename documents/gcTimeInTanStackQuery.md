TanStack Query — gcTime

gcTime (Garbage Collection Time) determines how long inactive query data stays in the cache before TanStack Query removes it.
How does it work?
Suppose you visit the Products page:

1. TanStack Query fetches products and stores them in the cache.
2. You navigate away from the Products page.
3. The query becomes inactive because no component is observing it.
4. TanStack Query starts the gcTime countdown.
5. If the query remains inactive until the countdown expires, its cached data is garbage collected.
   Default gcTime: 5 minutes in the browser.

**Practical example**:

const { data } = useQuery({
  queryKey: ["products"],
  queryFn: fetchProducts,
  gcTime: 1000 * 60 * 2, // 2 minutes
});
