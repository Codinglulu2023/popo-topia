/* components */
import { memo } from 'react'
import { Slider } from 'antd'

const Scale = ({ value, onChange }) => {
  // Convert between scale value and slider value
  const toSliderValue = (scaleValue) => {
    if (!scaleValue) return 1 // Default to 1x if no value provided
    if (scaleValue === 'full') return 2 // 'full' maps to 2x
    if (scaleValue.startsWith('origin-')) {
      return parseFloat(scaleValue.replace('origin-', ''))
    }
    return 1 // 'origin' maps to 1x
  }

  const fromSliderValue = (sliderValue) => {
    if (sliderValue === 2) return 'full'
    if (sliderValue === 1) return 'origin'
    return `origin-${sliderValue}`
  }

  const handleChange = (sliderValue) => {
    const result = fromSliderValue(sliderValue);
    console.log('Scale slider changed:', { sliderValue, result });
    onChange(result);
  }

  return (
    <div className="scale-container">
      <Slider
        min={0.4}
        max={2}
        step={0.2}
        value={toSliderValue(value)}
        onChange={handleChange}
        tooltip={{
          formatter: (value) => `${value}x`
        }}
      />
      <style jsx>{`
        .scale-container {
          padding: 0 10px;
          margin-top: 8px;
        }
      `}</style>
    </div>
  )
}

export default memo(Scale)
