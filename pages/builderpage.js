import React from "react";
import { BuilderComponent, builder, useIsPreviewing } from "@builder.io/react";
import "./builder-registry";

// Builder Public API Key set in .env file
builder.init("8648275e58224d4ea4e099063e9c9ff5");

export default function BuilderPage() {
  const isPreviewingInBuilder = useIsPreviewing();
  const [notFound, setNotFound] = React.useState(false);
  const [content, setContent] = React.useState(null);
  const locale = 'en';

  // get the page content from Builder
  React.useEffect(() => {
    async function fetchContent() {

      const content = await builder
        .get("page", {
          url: window.location.pathname,
          locale
        })
        .promise();

      setContent(content);
      setNotFound(!content);

      // if the page title is found,
      // set the document title
      if (content?.data.title) {
        document.title = content.data.title;
      }
    }
    fetchContent();
  }, []);

  // Handle the case where content is null
  if (content === null) {
    return <div>Loading...</div>; // Render a loading state or return null
  }

  // If no page is found, return a 404 page
  if (notFound) {
    return <div>404 - Page Not Found</div>;
  }

  console.log(content);
  // Render the content if it exists
  return (
    <div>
      <h1>{content?.data.title || "Untitled Page"}</h1>

      <BuilderComponent model="page" locale={locale} content={content || undefined} />
    </div>
  );
}
