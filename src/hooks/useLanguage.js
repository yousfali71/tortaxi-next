import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "../slices/languageSlice";

export const useLanguage = () => {
  const lang = useSelector((state) => state.language.current.toUpperCase());
  const dispatch = useDispatch();

  const changeLanguage = (langCode) => {
    dispatch(setLanguage(langCode.toUpperCase()));
  };

  return { language: lang, changeLanguage };
};
