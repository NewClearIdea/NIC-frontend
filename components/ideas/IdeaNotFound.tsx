import { Button } from "../ui/Button";
import { PageTitle } from "../ui/Page";

export function IdeaNotFound() {
  return (
    <>
      <PageTitle title="We could not find that idea">It may have moved or been removed from the catalogue.</PageTitle>
      <Button href="/ideas">Browse all ideas</Button>
    </>
  );
}
