'use client'

import { ArchiveIcon, ValueNoneIcon, MagnifyingGlassIcon } from '@radix-ui/react-icons'
import { Button, Flex, Select, Text, TextField } from '@radix-ui/themes'
import { useEffect, useState } from 'react'
import { CreateFile } from '../components/CreateFile'
import { CreateFolder } from '../components/CreateFolder'

type ExplorerItem = {
  id: string
  name: string
  type: 'file' | 'folder'
  icon?: string
  fileType?: string
  children?: ExplorerItem[]
  createdAt: string
}

export default function Page() {
  const [items, setItems] = useState<ExplorerItem[]>([])
  const [openFolderDialog, setOpenFolderDialog] = useState(false)
  const [openFileDialog, setOpenFileDialog] = useState(false)

  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null)
  const [folderPath, setFolderPath] = useState<{ id: string | null; name: string }[]>([{ id: null, name: 'Home', },])

  const [type, setType] = useState<string>('all')
  const [sorted, setSorted] = useState<string>('default')
  const [search, setSearch] = useState<string>('')

  useEffect(() => {
    const data = localStorage.getItem('file-explorer')
    if (data) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setItems(JSON.parse(data))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('file-explorer', JSON.stringify(items))
  }, [items])

  function findFolder(items: ExplorerItem[], folderId: string | null): ExplorerItem[] {
    if (!folderId) {
      return items
    }

    for (const item of items) {
      if (item.id === folderId && item.type === 'folder') {
        return item.children || []
      }

      if (item.children) {
        const result = findFolder(
          item.children,
          folderId
        )

        if (result.length > 0) {
          return result
        }
      }
    }

    return []
  }

  function insertNode(
    tree: ExplorerItem[],
    folderId: string | null,
    newNode: ExplorerItem
  ): ExplorerItem[] {
    if (folderId === null) {
      return [...tree, newNode]
    }

    return tree.map(item => {
      if (item.id === folderId && item.type === 'folder') {
        return {
          ...item,
          children: [
            ...(item.children || []),
            newNode,
          ],
        }
      }

      if (item.children) {
        return {
          ...item,
          children: insertNode(
            item.children,
            folderId,
            newNode
          ),
        }
      }

      return item
    })
  }

  function createFolder(data: {
    name: string
    icon: string
  }) {
    const newFolder: ExplorerItem = {
      id: crypto.randomUUID(),
      name: data.name,
      icon: data.icon,
      type: 'folder',
      children: [],
      createdAt: new Date().toISOString(),
    }

    setItems(prev =>
      insertNode(
        prev,
        currentFolderId,
        newFolder
      )
    )
  }

  function createFile(data: {
    name: string
    fileType: string
    icon: string
  }) {
    const newFile: ExplorerItem = {
      id: crypto.randomUUID(),
      name: data.name,
      type: 'file',
      fileType: data.fileType,
      icon: data.icon,
      createdAt: new Date().toISOString(),
    }

    setItems(prev =>
      insertNode(
        prev,
        currentFolderId,
        newFile
      )
    )
  }

  const currentItems = findFolder(items, currentFolderId)

  const filteredItems = currentItems.filter((item) => {
    const matchesType = type === 'all' || item.type === type

    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())

    return matchesType && matchesSearch
  })

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sorted === "name") {
      return a.name.localeCompare(b.name)
    }

    if (sorted === "date") {
      return (
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    }

    return 0
  })

  return (
    <div className="m-10">
      <h1 className="text-center text-3xl font-bold">File Explorer</h1>
      {/* Navbar - path and folder, file creation buttons */}
      <Flex justify="between">
        <Flex wrap="wrap" gap="1" align="center" mt="4">
          <Text size="2" className="text-black font-bold">
            Path:
          </Text>
          {folderPath.map((path, index) => {
            const isLast = index === folderPath.length - 1
            return (
              <Flex key={path.id ?? 'home'} align="center" gap="1">
                <button
                  disabled={isLast}
                  className={
                    isLast ? 'text-sm font-medium text-violet-500' : 'text-sm text-black hover:text-violet-500 cursor-pointer'
                  }
                  onClick={() => {
                    setCurrentFolderId(path.id)
                    setFolderPath(folderPath.slice(0, index + 1))
                    setType('all')
                    setSorted('default')
                    setSearch('')
                  }}
                >
                  {path.name}
                </button>
                {!isLast && (
                  <Text size="2" color="gray">
                    /
                  </Text>
                )}
              </Flex>
            )
          })}
        </Flex>
        <Flex justify="end" gap="3" mt="4">
          <Button onClick={() => setOpenFolderDialog(true)} variant='soft' className="cursor-pointer!">New Folder</Button>
          <Button onClick={() => setOpenFileDialog(true)} variant='soft' className="cursor-pointer!">New File</Button>
        </Flex>
      </Flex>
      {/* Filters and search bar*/}
      <Flex direction="row" justify="between" align="center" className="mt-4!">
        {/* filters */}
        <Flex gap='5'>
          <Flex direction="row" align="center">
            <Text>Sort by :</Text>
            <Select.Root value={sorted} onValueChange={setSorted}>
              <Select.Trigger
                radius="large"
                placeholder="Sort by"
                className="h-10! w-40! rounded-lg! cursor-pointer! ml-2!"
              />
              <Select.Content>
                <Select.Item value="default">Default</Select.Item>
                <Select.Item value="name">Name (A - Z)</Select.Item>
                <Select.Item value="date">Date modified (Latest)</Select.Item>
              </Select.Content>
            </Select.Root>
          </Flex>
          <Flex direction="row" align="center">
            <Text>Filters : {' '}</Text>
            <Select.Root value={type} onValueChange={setType}>
              <Select.Trigger radius="large" placeholder="Filter by type" className='h-10! w-40! rounded-lg! cursor-pointer! ml-2!' />
              <Select.Content>
                <Select.Item value="all">All Types</Select.Item>
                <Select.Item value="folder">Folders</Select.Item>
                <Select.Item value="file">Files</Select.Item>
              </Select.Content>
            </Select.Root>
          </Flex>
          <Button
            variant="soft"
            onClick={() => {
              setSorted("default")
              setType("all")
              setSearch('')
            }}
            className="h-10! w-40! rounded-lg! cursor-pointer!"
          >
            Clear Filters
          </Button>
        </Flex>
        {/* search bar */}
        <Flex>
          <TextField.Root
            value={search}
            placeholder="Search files or folders..."
            size="3"
            className="w-full max-w-md"
            onChange={(e) => {
              setSearch(e.target.value)
            }}
          >
            <TextField.Slot>
              <MagnifyingGlassIcon width="16" height="16" />
            </TextField.Slot>
          </TextField.Root>
        </Flex>
      </Flex>
      {/* Dialog of folder and file creation */}
      <CreateFolder
        open={openFolderDialog}
        onOpenChange={setOpenFolderDialog}
        onCreate={createFolder}
      />
      <CreateFile
        open={openFileDialog}
        onOpenChange={setOpenFileDialog}
        onCreate={createFile}
      />
      <div className="mt-8">
        {items.length === 0 ?
          <div className='flex flex-col justify-center items-center h-150'>
            <ArchiveIcon width={40} height={40} />
            <h1>No folder or files created</h1>
          </div>
          :
          <div>
            {currentItems.length === 0 ?
              <div className='flex flex-col justify-center items-center h-150'>
                <ValueNoneIcon width={40} height={40} />
                <h1>This folder is empty.</h1>
              </div>
              : <div>
                {filteredItems.length === 0 ?
                  <div className='flex flex-col justify-center items-center h-150'>
                    <ValueNoneIcon width={40} height={40} />
                    <h1>Nothing matches. Try to adjust the filters or search data.</h1>
                  </div>
                  :
                  <div className='flex flex-wrap'>
                    {sortedItems.map(item => (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 rounded-xl border border-black/5 px-3 py-2 ml-2 mr-2 mt-1 mb-1 cursor-pointer"
                        onClick={() => {
                          if (item.type === 'folder') {
                            setCurrentFolderId(item.id)
                            setFolderPath(prev => [
                              ...prev,
                              {
                                id: item.id,
                                name: item.name,
                              },
                            ])
                            setSearch('')
                            setType('all')
                          }
                        }}
                      >
                        <span className="text-lg">
                          {item.icon}
                        </span>
                        <span className="text-sm font-medium">
                          {item.name}
                        </span>
                      </div>
                    ))
                    }
                  </div>
                }
              </div>
            }
          </div>
        }
      </div>
    </div>
  )
}