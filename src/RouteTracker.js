import { useEffect } from "react";
import { useLocation } from "react-router-dom";
// import { pageView } from "./analytics";

const RouteTracker = () => {
	const location = useLocation();

	useEffect(() => {

		window.dataLayer = window.dataLayer || [];
		window.dataLayer.push({
			event: "pageview",
			page: location.pathname,
		});

		// Microsoft Clarity
		if (window.clarity) {
			window.clarity("set", "page", location.pathname);
		}
	}, [location]);

	return null;
};

export default RouteTracker;
