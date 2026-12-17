// export const GA_TRACKING_ID = "G-5DPSXJRCKC";

// export const pageView = (path) => {
// 	if (window.gtag) {
// 		window.gtag("config", GA_TRACKING_ID, {
// 			page_path: path,
// 		});
// 	}
// };

// Push generic event to GTM
// export const trackEvent = (action, category, label, value) => {
//   if (window.gtag) {
//     window.gtag("event", action, {
//       event_category: category,
//       event_label: label,
//       value: value,
//     });
//   }
// };

export const trackEvent = (eventName, params = {}) => {
	window.dataLayer = window.dataLayer || [];

	window.dataLayer.push({
		event: eventName,
		...params,
	});
};

export const trackClarityEvent = (eventName) => {
	if (window.clarity) {
		window.clarity("event", eventName);
	}
};
