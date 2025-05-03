"use client";
import React, {
  createContext,
  useEffect,
  useState,
  useContext,
  useLayoutEffect,
} from "react";

const ScreenContext = createContext();

export const ScreenProvider = (props) => {
  const [isDesktopScreen, setIsDesktopScreen] = useState(true);
  const [screenWidth, setScreenWidth] = useState("");

  useEffect(() => {
    function handleResize() {
      const { innerWidth } = window;
      setScreenWidth(innerWidth);
      if (innerWidth < 768) {
        setIsDesktopScreen(false);
      } else {
        setIsDesktopScreen(true);
      }
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <ScreenContext.Provider
      value={{
        isDesktopScreen,
        setIsDesktopScreen,
        screenWidth,
      }}
      {...props}
    />
  );
};

export function useScreenContext() {
  return useContext(ScreenContext);
}
