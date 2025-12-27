import CssIcon from "../components/svg/CssIcon";
import HtmlIcon from "../components/svg/HtmlIcon";
import JsIcon from "../components/svg/JsIcon";

export type ExtensionsTypes = ".html" | ".css" | ".js";

const filesIcons: { [key in ExtensionsTypes]: () => JSX.Element } = {
  ".html": HtmlIcon,
  ".css": CssIcon,
  ".js": JsIcon,
};

export default filesIcons;
