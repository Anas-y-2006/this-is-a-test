import { useCallback, useState } from 'react'
import type { Level, LevelFormData } from '../types/level'

export const useLevels = () => {
  const [levels, setLevels] = useState<Array<Level>>([
    {
      id: '1',
      name: 'المستوى المجتهد الأول',
      meetings: 3,
      passingMark: 60,
      isEditing: false,
    },
  ])

  const addNewLevel = useCallback(() => {
    const newLevel: Level = {
      id: Date.now().toString(),
      name: '',
      meetings: 0,
      passingMark: 0,
      isEditing: true,
    }
    setLevels((prev) => [...prev, newLevel])
  }, [])

  const updateLevel = useCallback((id: string, data: LevelFormData) => {
    setLevels((prev) =>
      prev.map((level) =>
        level.id === id ? { ...level, ...data, isEditing: false } : level,
      ),
    )
  }, [])

  const editLevel = useCallback((id: string) => {
    setLevels((prev) =>
      prev.map((level) =>
        level.id === id ? { ...level, isEditing: true } : level,
      ),
    )
  }, [])

  const deleteLevel = useCallback((id: string) => {
    setLevels((prev) => prev.filter((level) => level.id !== id))
  }, [])

  const cancelEdit = useCallback(
    (id: string) => {
      const level = levels.find((l) => l.id === id)
      if (level && !level.name && !level.meetings && !level.passingMark) {
        // If it's a new empty level, delete it
        deleteLevel(id)
      } else {
        // If it's an existing level, just cancel editing
        setLevels((prev) =>
          prev.map((level) =>
            level.id === id ? { ...level, isEditing: false } : level,
          ),
        )
      }
    },
    [levels, deleteLevel],
  )

  return {
    levels,
    addNewLevel,
    updateLevel,
    editLevel,
    deleteLevel,
    cancelEdit,
  }
}
