import { useState } from 'react'

const defaultValues = {
  username: 'johndoe',
  firstname: 'John',
  lastname: 'Doe',
  gender: 'Male',
  hobbies: ['Music', 'Movies'],
  department: 'Accounting',
  job: 'Accountant'
}

const jobsByDepartment = {
  Accounting: [
    'Accountant',
    'Auditor',
    'Accounting Manager'
  ],

  IT: [
    'Software Developer',
    'Web Designer',
    'IT Support Specialist'
  ],

  HR: [
    'HR Officer',
    'Recruitment Specialist',
    'HR Manager'
  ],

  Marketing: [
    'Marketing Officer',
    'Content Creator',
    'Digital Marketing Manager'
  ],

  Finance: [
    'Financial Analyst',
    'Financial Officer',
    'Finance Manager'
  ]
}

function UserRegistration() {

  const [form, setForm] = useState({
    ...defaultValues,
    hobbies: [...defaultValues.hobbies]
  })

  const [submitted, setSubmitted] = useState(null)

  // Update text inputs and dropdowns
  function handleChange(event) {
    const { name, value } = event.target

    if (name === 'department') {
      setForm({
        ...form,
        department: value,
        job: jobsByDepartment[value][0]
      })
    } else {
      setForm({
        ...form,
        [name]: value
      })
    }
  }

  // Update selected hobbies
  function handleHobbyChange(event) {
    const { value, checked } = event.target

    let newHobbies = [...form.hobbies]

    if (checked) {
      newHobbies.push(value)
    } else {
      newHobbies = newHobbies.filter(
        hobby => hobby !== value
      )
    }

    setForm({
      ...form,
      hobbies: newHobbies
    })
  }

  // Submit form
  function handleSubmit(event) {
    event.preventDefault()

    setSubmitted({
      ...form,
      hobbies: [...form.hobbies]
    })
  }

  // Reset form
  function handleReset() {
    setForm({
      ...defaultValues,
      hobbies: [...defaultValues.hobbies]
    })

    setSubmitted(null)
  }

  return (
    <div className="container">

      <div className="card">

        <h1>User Registration</h1>

        <p className="subtitle">
          Please complete your information below.
        </p>

        <form onSubmit={handleSubmit} onReset={handleReset}>

          {/* Username */}
          <div className="form-group">
            <label>Username</label>

            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* Firstname */}
          <div className="form-group">
            <label>Firstname</label>

            <input
              type="text"
              name="firstname"
              value={form.firstname}
              onChange={handleChange}
              required
            />
          </div>

          {/* Lastname */}
          <div className="form-group">
            <label>Lastname</label>

            <input
              type="text"
              name="lastname"
              value={form.lastname}
              onChange={handleChange}
              required
            />
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>

            <div className="options">

              {['Male', 'Female', 'Others'].map(gender => (
                <label key={gender}>
                  <input
                    type="radio"
                    name="gender"
                    value={gender}
                    checked={form.gender === gender}
                    onChange={handleChange}
                  />
                  {gender}
                </label>
              ))}

            </div>
          </div>

          {/* Hobbies */}
          <div className="form-group">
            <label>Hobbies</label>

            <div className="options">

              {['Music', 'Movies', 'Plastic Model'].map(hobby => (
                <label key={hobby}>
                  <input
                    type="checkbox"
                    value={hobby}
                    checked={form.hobbies.includes(hobby)}
                    onChange={handleHobbyChange}
                  />
                  {hobby}
                </label>
              ))}

            </div>
          </div>

          {/* Department */}
          <div className="form-group">
            <label>Department</label>

            <select
              name="department"
              value={form.department}
              onChange={handleChange}
            >

              {Object.keys(jobsByDepartment).map(department => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}

            </select>
          </div>

          {/* Job Position */}
          <div className="form-group">
            <label>Job Position</label>

            <select
              name="job"
              value={form.job}
              onChange={handleChange}
            >

              {jobsByDepartment[form.department].map(job => (
                <option key={job} value={job}>
                  {job}
                </option>
              ))}

            </select>
          </div>

          {/* Buttons */}
          <div className="buttons">

            <button type="reset" className="reset-btn">
              Reset
            </button>

            <button type="submit" className="submit-btn">
              Submit
            </button>

          </div>

        </form>

        {/* Submitted Information */}
        {submitted && (

          <div className="result">

            <h2>Submitted Information</h2>

            <div className="result-row">
              <span>Username</span>
              <strong>{submitted.username}</strong>
            </div>

            <div className="result-row">
              <span>Firstname</span>
              <strong>{submitted.firstname}</strong>
            </div>

            <div className="result-row">
              <span>Lastname</span>
              <strong>{submitted.lastname}</strong>
            </div>

            <div className="result-row">
              <span>Hobbies</span>
              <strong>
                {submitted.hobbies.length > 0
                  ? submitted.hobbies.join(', ')
                  : 'None selected'}
              </strong>
            </div>

            <div className="result-row">
              <span>Gender</span>
              <strong>{submitted.gender}</strong>
            </div>

            <div className="result-row">
              <span>Department</span>
              <strong>{submitted.department}</strong>
            </div>

            <div className="result-row">
              <span>Job</span>
              <strong>{submitted.job}</strong>
            </div>

          </div>

        )}

      </div>

    </div>
  )
}

export default UserRegistration