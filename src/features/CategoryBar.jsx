import React ,{useState} from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {setCategory} from '../slices/categorySlice'
const CategoryBar = () => {
    const apiData = useSelector((state)=>state.api.products)
    const categories = [...new Set (apiData.map((item)=>item.category))]
    const dispatch = useDispatch()
    const [isOpen, setIsOpen] = useState(false);

  // toggle function
  const handleToggle = () => {
    setIsOpen(!isOpen);}
  return (
    <div className="bg-amber-500 p-2">
      {/* Desktop view */}
      <div className="hidden md:flex space-x-6">
        <p
          className="cursor-pointer"
          onClick={() => dispatch(setCategory(""))}
        >
          All
        </p>
        {categories.map((el) => (
          <p
            className="cursor-pointer"
            key={el}
            onClick={() => dispatch(setCategory(el))}
          >
            {el}
          </p>
        ))}
      </div>

      {/* Mobile view */}
      <div className="md:hidden">
        {/* Toggle button */}
        <button
          className="flex items-center justify-between w-full text-left font-medium text-black"
          onClick={handleToggle}
        >
          <span>📂 Categories</span>
          <span className="text-xl">{isOpen ? "▲" : "▼"}</span>
        </button>

        {/* Collapsible menu */}
        {isOpen && (
          <div className="flex flex-col mt-2 space-y-2">
            <p
              className="cursor-pointer"
              onClick={() => dispatch(setCategory(""))}
            >
              All
            </p>
            {categories.map((el) => (
              <p
                className="cursor-pointer"
                key={el}
                onClick={() => dispatch(setCategory(el))}
              >
                {el}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default CategoryBar
