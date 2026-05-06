'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { Cross2Icon } from '@radix-ui/react-icons'
import { Button, Card, Flex, IconButton, Select, Text, TextField } from '@radix-ui/themes'
import { useState } from 'react'

type Props = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onCreate: (data: {
        name: string
        icon: string
    }) => void
}

const folderIcons = [
    { icon: '📁', name: 'File Folder Icon' },
    { icon: '📂', name: 'Open File Folder Icon' },
    { icon: '🗂️', name: 'Card Index Dividers Icon' },
    { icon: '🖼️', name: 'Gallery Icon' },
    { icon: '🎵', name: 'Music icon' },
    { icon: '📄', name: 'Documents Icon' },
    { icon: '👾', name: 'Games Icon' },
    { icon: '⬇️', name: 'Download Icon' },
    { icon: '🎥', name: 'Videos Icon' },
    { icon: '💀', name: 'Danger Icon' },
    { icon: '👺', name: 'Ultimate angry Icon' },
]

export function CreateFolder({ open, onOpenChange, onCreate, }: Props) {
    const [name, setName] = useState<string>('')
    const [icon, setIcon] = useState<string>('')
    const [nameError, setNameError] = useState<string>("")
    const [iconError, setIconError] = useState<string>("")

    function handleCreate() {
        if (!name.trim()) {
            setNameError("*Name can not be empty")
            return
        }
        if (!icon.trim()) {
            setIconError("*Icon should be selected")
            return
        }
        onCreate({
            name,
            icon,
        })
        setName('')
        setIcon('')
        onOpenChange(false)
        setNameError('')
        setIconError('')
    }

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-105 -translate-x-1/2 -translate-y-1/2 outline-none">
                    <Card className="overflow-visible border border-black/5 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] p-3! rounded-3xl!">                        <Flex direction="column" gap="5">
                        <Flex align="center" justify="between">
                            <Dialog.Title>
                                <Text size="3" weight="bold">
                                    New Folder
                                </Text>
                            </Dialog.Title>
                            <Dialog.Close asChild>
                                <IconButton
                                    variant="soft"
                                    color="gray"
                                    radius="full"
                                    className="h-8! w-8! cursor-pointer! rounded-[50%]!"
                                    onClick={() => {
                                        setNameError("")
                                        setIconError("")
                                    }}
                                >
                                    <Cross2Icon width={16} height={16} />
                                </IconButton>
                            </Dialog.Close>
                        </Flex>

                        <Flex direction="column" gap="2" className='mb-1'>
                            <Text size="2" weight="medium">
                                Folder Name
                            </Text>
                            <TextField.Root
                                size="3"
                                radius="large"
                                placeholder="Enter folder name"
                                value={name}
                                onChange={e => {
                                    setName(e.target.value)
                                    setNameError("")
                                }}
                                className='rounded-lg! h-10!'
                            />
                            {nameError && <p className='text-red-500'>{nameError}</p>}
                        </Flex>

                        <Flex direction="column" gap="2">
                            <Text size="2" weight="medium">
                                Folder Icon
                            </Text>
                            <Select.Root value={icon}
                                onValueChange={value => {
                                    setIcon(value)
                                    setIconError('')
                                }}>
                                <Select.Trigger radius="large" placeholder="Select folder icon" className='h-10! rounded-lg! cursor-pointer!' />
                                <Select.Content position="popper" className="z-9999!">
                                    {folderIcons.map(item => (
                                        <Select.Item key={item.name} value={item.icon} className="hover:bg-violet-300!" >
                                            <Flex align="center" gap="2">
                                                <Text size="4">
                                                    {item.icon}
                                                </Text>
                                                <Text size="2">
                                                    {item.name}
                                                </Text>
                                            </Flex>
                                        </Select.Item>
                                    ))}
                                </Select.Content>
                            </Select.Root>
                            {iconError && <p className='text-red-500'>{iconError}</p>}
                        </Flex>

                        <Flex className='flex! justify-end! mt-2!'>
                            <Button
                                variant="soft"
                                color="violet"
                                radius="large"
                                onClick={handleCreate}
                                className='p-2! cursor-pointer! rounded-lg!'
                            >
                                Create Folder
                            </Button>
                        </Flex>
                    </Flex>
                    </Card>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}