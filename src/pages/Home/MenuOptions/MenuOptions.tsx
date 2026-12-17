
// // import { Link } from "react-router-dom";
// // import { ArrowUpRight } from "lucide-react";

// // type MenuOptionsProps = {
// //   variant: "desktop" | "overlay";
// //   onNavigate?: () => void;
// // };

// // const menuItems = [
// //   { label: "Book My Time", href: "/#book", number: "01" },
// //   { label: "Skills", href: "/#skills", number: "02" },
// //   { label: "Updates", href: "/#updates", number: "03" },
// //   { label: "About", href: "/#about", number: "04" },
// //   { label: "Chat With Me", href: "/chat", number: "05" },
// //   { label: "Contact", href: "/#contact", number: "06" },
// //   { label: "Projects", href: "/#projects", number: "07" },
// // ];

// // export default function MenuOptions({
// //   variant,
// //   onNavigate,
// // }: MenuOptionsProps) {
// //   const isOverlay = variant === "overlay font-aldrich";

// //   return (
// //     <nav
// //       className={
// //         isOverlay ? "navigation-links text-black " : "desktop-nav text-black"
// //       }
// //       aria-label="Main navigation"
// //     >
// //       {menuItems.map((item) => {
// //         const className = isOverlay
// //           ? "navigation-link text-black"
// //           : item.label === "Book My Time"
// //             ? "desktop-nav-link desktop-book-link"
// //             : "desktop-nav-link";

// //         const content = (
// //           <>
// //             {isOverlay && (
// //               <span className="navigation-number">
// //                 {item.number}
// //               </span>
// //             )}

// //             <span className={isOverlay ? "navigation-label" : ""}>
// //               {item.label}
// //             </span>

// //             {isOverlay && (
// //               <ArrowUpRight
// //                 className="navigation-arrow"
// //                 size={22}
// //                 aria-hidden="true"
// //               />
// //             )}
// //           </>
// //         );

// //         const handleClick = () => onNavigate?.();

// //         if (item.href === "/chat") {
// //           return (
// //             <Link
// //               key={item.number}
// //               to="/chat"
// //               className={className}
// //               onClick={handleClick}
// //               tabIndex={isOverlay ? undefined : 0}
// //             >
// //               {content}
// //             </Link>
// //           );
// //         }

// //         return (
// //           <a
// //             key={item.number}
// //             href={item.href}
// //             className={className}
// //             onClick={handleClick}
// //           >
// //             {content}
// //           </a>
// //         );
// //       })}
// //     </nav>
// //   );
// // }




// import gsap from "gsap";

// import {useGSAP} from "@gsap/react"
// import {SplitText} from "gsap/SplitText";

// import { Link } from "react-router-dom";


// gsap.registerPlugin(SplitText, useGSAP);



// export default function MenuOptions() {

//   const menuItems = [
//     { label: "Skills", href: "/skills", number: "02" },
//     { label: "Updates", href: "/updates", number: "03" },
//     { label: "About", href: "/about", number: "04" },
//     { label: "Contact", href: "/contact", number: "06" },
//     { label: "Projects", href: "/projects", number: "07" },
//   ];

//   useGSAP(() => {

    


//     gsap.from(".desktop-text", {
//       duration: 0.8,
//       opacity: 0,
//       filter: "blur(10px)",
      
//       ease: "power3.out",
//     });
//   });


//   function onHoverMenuItem(event: React.MouseEvent<HTMLElement, MouseEvent>) {
//     const target = event.currentTarget;
//     gsap.to(".navigation-label", {
//   duration: 0.5,
//   filter: "blur(2px)",
//   ease: "power3.out",
// });
//     event.preventDefault();
//      gsap.to(target, {
//   duration: 0.5,
//   filter: "blur(0px)",
//   ease: "power3.out",
// });

//   }

//    function OnMouseLeaves(event: React.MouseEvent<HTMLElement, MouseEvent>) {



//     event.preventDefault();


//     gsap.to(".navigation-label", {
//     duration: 0.5,
//     filter: "blur(0px)",
//     ease: "power3.out",
//     });
    

    

//   }

//     return (

//         <div className="navigation-container"  >
      
        




        
        
//         <div className="navigation-container"  onMouseLeave={OnMouseLeaves}>
        
//         <nav   className="hidden desktop-text font-mono lg:flex navigation-links   gap-10 text-black font-aldrich float-right" aria-label="Main navigation">

//             {menuItems.map((item) => (
//             <Link
//             key={item.number}
//             to={item.href}
//             className="navigation-link text-black"
//             >
//             {/* <span className="navigation-number">{item.number}</span> */}
//             <span onMouseEnter={onHoverMenuItem}  onMouseLeave={OnMouseLeaves} className="navigation-label aldrich ">{item.label}</span>
//             {/* <ArrowUpRight
//                 className="navigation-arrow"
//                 size={22}
//                 aria-hidden="true"
//             /> */}
//             </Link>
//         ))}


//         </nav>

//         </div>

//         </div>

        
        
//     );
// }












// src/pages/Home/MenuOptions/MenuOptions.tsx
// Only the menu items changed: every link now points to a route that exists in AppRoutes.
import gsap from "gsap";

import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

import { Link } from "react-router-dom";

gsap.registerPlugin(SplitText, useGSAP);

// Valid public routes (see AppRoutes):  /skills  /portfolio  /about  /contact
// "Updates" was removed: there is no /updates page yet. Add it back here
// (and a <Route path="updates" .../> in AppRoutes) when you build it.
export const publicMenuItems = [
  { label: "Skills", href: "/skills", number: "02" },
  { label: "Portfolio", href: "/portfolio", number: "03" },
  { label: "About", href: "/about", number: "04" },
  { label: "Contact", href: "/contact", number: "05" },
];

export default function MenuOptions() {
  const menuItems = publicMenuItems;

  useGSAP(() => {
    gsap.from(".desktop-text", {
      duration: 0.8,
      opacity: 0,
      filter: "blur(10px)",

      ease: "power3.out",
    });
  });

  function onHoverMenuItem(event: React.MouseEvent<HTMLElement, MouseEvent>) {
    const target = event.currentTarget;
    gsap.to(".navigation-label", {
      duration: 0.5,
      filter: "blur(2px)",
      ease: "power3.out",
    });
    event.preventDefault();
    gsap.to(target, {
      duration: 0.5,
      filter: "blur(0px)",
      ease: "power3.out",
    });
  }

  function OnMouseLeaves(event: React.MouseEvent<HTMLElement, MouseEvent>) {
    event.preventDefault();

    gsap.to(".navigation-label", {
      duration: 0.5,
      filter: "blur(0px)",
      ease: "power3.out",
    });
  }

  return (
    <div className="navigation-container">
      <div className="navigation-container" onMouseLeave={OnMouseLeaves}>
        <nav
          className="hidden desktop-text font-mono lg:flex navigation-links   gap-10 text-black font-aldrich float-right"
          aria-label="Main navigation"
        >
          {menuItems.map((item) => (
            <Link
              key={item.number}
              to={item.href}
              className="navigation-link text-black"
            >
              <span
                onMouseEnter={onHoverMenuItem}
                onMouseLeave={OnMouseLeaves}
                className="navigation-label aldrich "
              >
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}