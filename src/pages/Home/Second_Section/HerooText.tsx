
import "./HerooText.css";

type HerooTextProps = {
  side: "left" | "right";
  texts: string[];
  indexOffset?: number;
  topStart?: number;
};

const HerooText = ({
  side,
  texts,
  indexOffset = 0,
  topStart = 150,
}: HerooTextProps) => {
  return (
    <>
      {texts.map((text, index) => {
        const actualIndex = index + indexOffset;

        return (
          <div
            key={`${side}-${actualIndex}`}
            className={`
              heroo-${side}${actualIndex}-text
              absolute
              ${side === "left"
                ? "text-left left-[5%] sm:left-[10%] md:left-[15%] lg:left-[20%]"
                : "text-right right-[5%] sm:right-[10%] md:right-[15%] lg:right-[20%]"
              }
              z-20
              w-[220px]
              xs:w-[250px]
              sm:w-[280px]
              md:w-[320px]
              lg:w-[350px]
              text-[clamp(14px,2.5vw,24px)]
              font-medium
              leading-relaxed
            `}
            // style={{
            //   top: `${topStart + index * 10}vh`,
            // }}
            style={{
  top: `calc(${topStart}vh + ${index} * var(--heroo-gap, 10vh))`,
}}
          >
            <p
              className={`heroo-text-label heroo-tilt-${((actualIndex % 6) + 6) % 6}`}
            >
              {text}
            </p>
          </div>
        );
      })}
    </>
  );
};

export default HerooText;
