import React, { useContext } from 'react'
import './Main.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context';

const Main = () => {
    const { onSent, recentPrompt, showResult, loading, resData, setInput, input } = useContext(Context);

    return (
        <>

            <div className="main">
                <div className="nav">
                    <p>Gemini by Dedsec</p>
                    <img src={assets.user_icon} alt="" />
                </div>

                <div className="main-container">
                    {!showResult ? <>

                        <div className="greet">
                            <p><span>Hello, HAC</span></p>
                            <p>How Can I Help You Today?</p>
                        </div>

                        <div className="cards">


                            <div className="card">
                                <p>Weekend getaway ideas</p>
                                <img src={assets.compass_icon} alt="" />
                            </div>

                            <div className="card">
                                <p>Top hill stations to visit</p>
                                <img src={assets.bulb_icon} alt="" />
                            </div>

                            <div className="card">
                                <p>Best beaches for relaxation</p>
                                <img src={assets.menu_icon} alt="" />
                            </div>

                            <div className="card">
                                <p>Adventure trips for friends</p>
                                <img src={assets.code_icon} alt="" />
                            </div>

                        </div>
                    </> : <div className='result'>
                        <div className="result-title">
                            <img src={assets.user_icon} alt="" />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className="result-data">
                            <img src={assets.gemini_icon} alt="" />
                            {loading ? <div className="loader">
                                <hr />
                                <hr />
                                <hr />
                            </div> :
                                <p dangerouslySetInnerHTML={{ __html: resData }}></p>
                            }
                        </div>
                    </div>}



                    <div className="main-bottom">
                        <div className="search-box">
                            <input onChange={(e) => setInput(e?.target?.value)} value={input} type="text" placeholder='Enter a prompt here' />
                            <div>
                                <img src={assets.gallery_icon} alt="" />
                                <img src={assets.mic_icon} alt="" />
                                {input? <img onClick={() => onSent()} src={assets.send_icon} alt="" /> : null}
                            </div>
                        </div>
                        <p className="bottom-info">
                            Gemini may produce inaccurate or offensive responses that do not reflect our values.
                        </p>
                    </div>

                </div>

            </div>
        </>
    )
}

export default Main