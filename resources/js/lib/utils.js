import { clsx } from "clsx";
import { edjsHTML } from "editorjs-html";
import { toast } from "sonner";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function getAppName() {
    return import.meta.env.VITE_APP_NAME || "Laravel";
}

export function dateFormatter(format) {
    const date = new Date(format);
    const options = {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        hour12: true,
    };
    return new Intl.DateTimeFormat("en-US", options).format(date);
}

export function dateRange(format) {
    const date = new Date(format);
    const currentDate = new Date();
    const diffMilliseconds = currentDate - date;
    const diffSeconds = Math.floor(diffMilliseconds / 1000);

    if (diffSeconds < 60) {
        return "just now";
    } else if (diffSeconds < 3600) {
        const mins = Math.floor(diffSeconds / 60);
        return `${mins} ${mins === 1 ? "min" : "mins"} ago`;
    } else if (diffSeconds < 86400) {
        const hours = Math.floor(diffSeconds / 3600);
        return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
    } else if (diffSeconds < 2592000) {
        const days = Math.floor(diffSeconds / 86400);
        return `${days} ${days === 1 ? "day" : "days"} ago`;
    } else if (diffSeconds < 31536000) {
        const months = Math.floor(diffSeconds / 2592000);
        return `${months} ${months === 1 ? "month" : "months"} ago`;
    } else {
        const years = Math.floor(diffSeconds / 31536000);
        return `${years} ${years === 1 ? "year" : "years"} ago`;
    }
}

export function getYearFromDate(dateString) {
    const date = new Date(dateString);
    return date.getFullYear();
}

export function monthDayFormatter(format) {
    const date = new Date(format);
    const options = {
        month: "short",
        day: "numeric",
    };
    const formattedDate = new Intl.DateTimeFormat("en-US", options).format(
        date
    );
    const [month, day] = formattedDate.split(" ");
    return { month, day };
}

export function calculatePercentageDifference(price, initial) {
    if (typeof price !== "number" || typeof initial !== "number") {
        throw new Error("Both price and initial must be numbers");
    }

    const difference = price - initial;
    const percentageDifference = (difference / (price + initial)) * 100;

    return percentageDifference.toFixed(2) + "%";
}

export function copyToClipboard(text, message) {
    navigator.clipboard.writeText(text),
        toast.success(`${getAppName()}`, {
            description: message,
        });
}

// export function editorJsParser(data) {
//     const parser = edjsHTML();
//     const html = editorJsParser.parse(data);
//     return html;
// }

export function getRandomNumber() {
    return Math.floor(
        Math.random() * (Math.ceil(200) + Math.ceil(100)) + Math.ceil(100)
    );
}
