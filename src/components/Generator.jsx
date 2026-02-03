import { useState } from 'react';
import './Generator.css';

function Generator() {
    const [length, setLength] = useState(8);
    const [numberAllowed, setNumberAllowed] = useState(false);
    const [charAllowed, setCharAllowed] = useState(false);

    return (
        <div className='bg-[#ffffff2f] p-10 rounded-3xl'>
            <div className='flex items-center'>
                <input type="text" readOnly className='bg-white p-5 w-lg mr-4 rounded-xl' />
                <button>Copy</button>
            </div>
            <div className='mt-8 flex justify-center gap-10 items-center'>
                <div>
                    <input type="range" name="length" value={length} max={20}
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