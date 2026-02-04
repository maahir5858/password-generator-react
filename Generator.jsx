import { useState, useCallback, useEffect, useRef } from 'react';
import './Generator.css';

function Generator() {
    const [length, setLength] = useState(8);
    const [numberAllowed, setNumberAllowed] = useState(true);
    const [charAllowed, setCharAllowed] = useState(false);
    const [password, setPassword] = useState("");

    const passwordRef = useRef(null);

    const passwordGenerator = useCallback(() => {
        let pass = "";
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

        if (numberAllowed) {
            str += "1234567890";
        }
        if (charAllowed) {
            str += "!@#$%&*()-+_=[]{}";
        }

        for (let i=1 ; i<=length ; i++) {
            let char = Math.floor(Math.random() * str.length);
            pass += str.charAt(char);
        }

        setPassword(pass);
    }, [length, numberAllowed, charAllowed]);

    useEffect(() => {
        passwordGenerator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [length, numberAllowed, charAllowed]);

    function copyToClipboard() {
        // console.log(passwordRef.current);
        window.navigator.clipboard.writeText(passwordRef.current?.value);
        passwordRef.current?.select();
        // passwordRef.current?.selectionRange(0, 3);
    }

    return (
        <div className='bg-[#ffffff2f] p-10 rounded-3xl'>
            <p className="text-center text-[#add4f6] text-5xl font-extrabold mb-15 underline underline-offset-15">Password Generator</p>
            <div className='flex items-center'>
                <input type="text" readOnly className='bg-white p-5 w-lg mr-4 rounded-xl'
                    placeholder='Password'
                    value={password}
                    ref={passwordRef}
                />
                <button onClick={copyToClipboard}>
                    Copy
                </button>
            </div>
            <div className='mt-8 flex justify-center gap-10 items-center'>
                <div>
                    <input type="range" name="length" value={length} min={6} max={20}
                        onChange={(e) => setLength(e.target.value)} 
                    />
                    <label htmlFor="length">Length ({length})</label>
                </div>
                <div>
                    <input type="checkbox" name="numbers" id="numbers"
                        checked={numberAllowed}
                        onChange={() => setNumberAllowed(!numberAllowed)}
                    />
                    <label htmlFor="numbers">Numbers</label>
                </div>
                <div>
                    <input type="checkbox" name="chars" id="chars"
                        checked={charAllowed}
                        onChange={() => setCharAllowed(!charAllowed)}
                    />
                    <label htmlFor="chars">Characters</label>
                </div>
            </div>
        </div>
    );
}

export default Generator;