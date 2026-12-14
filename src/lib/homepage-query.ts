import { queryOptions } from "@tanstack/react-query";
import { HOME_DEFAULTS, type HomepageContent } from "./homepage-defaults";

const STATIC_CONTENT = HOME_DEFAULTS as HomepageContent;

export const homepageQueryOptions = () =>
  queryOptions({
    queryKey: ["homepage"],
    queryFn: () => ({ content: STATIC_CONTENT }),
    select: (result) => result.content,
    initialData: { content: STATIC_CONTENT },
    staleTime: Infinity,
  });