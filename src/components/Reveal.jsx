// Wrapper that renders any tag (article, div...) with the scroll-reveal classes.
// Example: <Reveal as="article" className="category-card">...</Reveal>
import useScrollReveal from "../hooks/useScrollReveal.js";

export default function Reveal(props) {
  // "as" picks the tag; it must be renamed to a capital letter to use it in JSX.
  const { as: Tag = "div", className = "", children, ...rest } = props;
  const { ref, revealClass } = useScrollReveal();
  return (
    <Tag ref={ref} className={(className + " " + revealClass).trim()} {...rest}>
      {children}
    </Tag>
  );
}
