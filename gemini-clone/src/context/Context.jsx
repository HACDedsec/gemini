import { createContext, useEffect, useState } from 'react';
import runChat from '../config/gemini.js';

export const Context = createContext();

const ContextProvider = ({ children }) => {

    const [input, setInput] = useState('');
    const [recentPrompt, setRecentPrompt] = useState([]);
    const [prevPrompts, setPrevPrompts] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resData, setResData] = useState('');

    const delayPara = (index, nextWord) => {
        setTimeout(() => {
            setResData((prev) => prev + nextWord);
        }, 75 * index)
    }

    const newChat = () =>{
        setLoading(false);
        setShowResult(false);
    }

    const onSent = async (prompt) => {
        setResData("");
        setLoading(true);
        setShowResult(true);
        let resp;
        if (prompt !== undefined) {
            resp = await runChat(prompt);
            setRecentPrompt(prompt);
        }
        else {
            setPrevPrompts([...prevPrompts, { prompt: input, response: resData }]);
            setRecentPrompt(input);
            resp = await runChat(input);
        }

        let resArray = resp.split("**");
        let newArray = ""
        for (let i = 0; i < resArray?.length; i++) {
            if (i === 0 || i % 2 !== 1) {
                newArray += resArray[i];
            }
            else {
                newArray += `<b>${resArray[i]}</b>`;
            }
        }
        let newRes2 = newArray?.split("*").join('<br/>')
        // setResData(newRes2);
        let finalRes = newRes2?.split(' ');
        for (let i = 0; i < finalRes?.length; i++) {
            delayPara(i, finalRes[i] + " ");
        }

        // setPrevPrompts([...prevPrompts, { prompt: input, response: newRes2 }]);
        setLoading(false);
        setinput('');
    }

    // useEffect(() => {
    //   // run once after mount (avoid calling during render)
    //   onSent('what is full form of FBI?');
    // }, []);

    const contextValue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resData,
        input,
        setInput,
        newChat
    }

    return (
        <Context.Provider value={contextValue}>
            {children}
        </Context.Provider>
    )

}

export default ContextProvider;