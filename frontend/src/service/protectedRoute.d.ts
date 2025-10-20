interface ProtectedRouteProps {
    children: React.ReactNode;
    requiredRole?: string[];
}
declare const ProtectedRoute: ({ children, requiredRole }: ProtectedRouteProps) => string | number | bigint | boolean | Iterable<import("react").ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<import("react").ReactNode> | null | undefined> | import("react/jsx-runtime").JSX.Element | null | undefined;
export default ProtectedRoute;
