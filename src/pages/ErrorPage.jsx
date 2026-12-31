import { Link, useRouteError, isRouteErrorResponse } from "react-router";

const ErrorPage = () => {
  const error = useRouteError();
  console.error("Caught route error:", error);

  return (
    <div>
      <h1>Oh no, this route doesn't exist!</h1>
      <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
        {isRouteErrorResponse(error)
          ? `${error.status} ${error.statusText}: ${JSON.stringify(error.data)}`
          : error instanceof Error
            ? `${error.name}: ${error.message}\n${error.stack}`
            : String(error)}
      </pre>
      <Link to="/">You can go back to the home page by clicking here, though!</Link>
    </div>
  );
};

export default ErrorPage;