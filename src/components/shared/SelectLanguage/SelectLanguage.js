import React from 'react';
import './SelectLanguage.scss';
import SingleLanguage from './SingleLanguage';
import { dataLocalStorage } from './dataLocalStorage';

import england from '../../../assets/nav/8135316451626934445 (2).png';
import albania from '../../../assets/nav/Rectangle 8665.png';
import german from '../../../assets/nav/Rectangle 8666.png';
import france from '../../../assets/nav/Rectangle 86661.png';
import italy from '../../../assets/nav/Rectangle 86662.png';
import spain from '../../../assets/nav/Rectangle 86663.png';
import turkey from '../../../assets/nav/Rectangle 86667.png';
import portugal from '../../../assets/nav/Flag_of_Portugal.svg.webp';
import russia from '../../../assets/nav/download.png';
import china from '../../../assets/nav/Flag_of_China.png';
import japan from '../../../assets/nav/Flag_of_Japan_(1870–1999).svg.png';


import { useDispatch , useSelector} from 'react-redux';
import {chooseLanguage } from '../../../store/actions/languageAction';
import {MdKeyboardArrowDown} from 'react-icons/md'

function SelectLanguage(){

    const dispatch = useDispatch();
    const language = useSelector((state) => state.language.language);

    const languages = [
        { value: 'en-GB', lang: ' United Kingdom - English', flag: england },
        { value: 'sq-AL', lang: '  Albania - Shqip', flag: albania },
        { value: 'de-DE', lang: 'Germany - Deutsch', flag: german },
        { value: 'fr-FR', lang: 'France - Français', flag: france },
        { value: 'it-IT', lang: 'Italy - Italiano', flag: italy },
        { value: 'es-ES', lang: 'Spain - Español', flag: spain },
        { value: 'tr-TR', lang: 'Turkey - Türkçe', flag: turkey },
        { value: 'pr-PR', lang: 'Portuguese - Portuguese', flag: portugal},
        { value: 'rs-RS', lang: 'Russian - Russkij', flag: russia},
        { value: 'ch-CH', lang: 'Chinese - Mandarin', flag: china},
        { value: 'jp-JP', lang: 'Japanese - Nihongo ', flag: japan}
    ];

      const handleLanguageChange = (language, locale) => {
        dispatch(chooseLanguage(locale));
        dataLocalStorage.setLanguage(language);
        dataLocalStorage.setLocale(locale);
      };
      let flag = null;
      switch (dataLocalStorage.getLocale()) {
        case 'en-GB':
          flag = england;
          break;
        case 'sq-AL':
          flag = albania;
          break;
        case 'de-DE':
          flag = german;
          break;
        case 'fr-FR':
          flag = france;
          break;
        case 'it-IT':
          flag = italy;
          break;
        case 'es-ES':
          flag = spain;
          break;
        case 'tr-TR':
          flag = turkey;
          break;
        case 'pr-PR':
          flag = portugal;
          break;
        case 'rs-RS':
          flag = russia;
          break;
        case 'jp-JP':
          flag = japan;
          break;
        case 'ch-CH':
          flag = china;
          break;

        default:
          flag = england;
      }
      return (
        <div className='select-language'>
          <img src={flag} alt='selected flag' />
          {/* {dataLocalStorage.getLanguage() || 'English'} */}
          <MdKeyboardArrowDown className='arrow' styles='up' />
    
          <div className='dropdown'>
            {languages
              .sort(function (a, b) {
                let lang1 = a.lang.toUpperCase();
                let lang2 = b.lang.toUpperCase();
                if (lang1 < lang2) {
                  return -1;
                }
                if (lang1 > lang2) {
                  return 1;
                }
                // names must be equal
                return 0;
              })
              .map((thisLang, i) => {
                return (
                  <SingleLanguage
                    value={thisLang.value}
                    key={i}
                    handleLanguageChange={() =>
                      handleLanguageChange(thisLang.lang, thisLang.value)
                    }
                    styles={thisLang.value === language && 'selected'}
                    language={thisLang.lang}
                    flag={thisLang.flag}
                  ></SingleLanguage>
                );
              })}
          </div>
        </div>
      );
}
export default SelectLanguage;