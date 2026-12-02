import "./AnimatedText.css";

type AnimatedTextProps = {
  text: string;
  classes?: string;

};

const AnimatedText = ({ text, classes }: AnimatedTextProps) => {
  return (
    < >
      <h2 className={`animated-text sticky-text ${classes || ""}`} >
        {text.split("").map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="animated-text-letter"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h2>
    </>
  );
};

export default AnimatedText;