import { useState } from 'react'

function App() {
 
  const [heroName, setHeroName] = useState('');
  const [realName, setRealName] = useState('');
  const [powerSource, setPowerSource] = useState('');
  const [powers, setPowers] = useState([]);
  
  return (
    <div className='form-wrap'>
      <h2>Superhero Application Form</h2>
      <p>Please complete all fields</p>
      <form>
        <div className='section'>
          <label>
          Hero Name
          <input type='text' 
          value= {heroName}
          onChange = {(e) => setHeroName(e.target.value)}
          />
          </label>
          <label>
            Real Name
            <input
              type='password'
              value={realName}
              onChange={e => setRealName(e.target.value)}
            />
          </label>
          <label className='section column'> 
            How did you get your powers?
            <select>
              <option value="">
                Select one
              </option>
              <option>
                Bitten by a strange creature
              </option>
              <option>
                Radioactive exposure
              </option>
              <option>
Science experiment
              </option>
              <option>
Alien heritage 
              </option>
              <option>
Ancient artifact discovery
              </option>
              <option>
Other
              </option>
              </select>
          </label>
        </div>
      </form>
    </div>
  )
}

export default App
