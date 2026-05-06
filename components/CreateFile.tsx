'use client'

import * as Dialog from '@radix-ui/react-dialog'
import {
    Button,
    Card,
    Flex,
    IconButton,
    Select,
    Text,
    TextField
} from '@radix-ui/themes'

import { Cross2Icon } from '@radix-ui/react-icons'
import { useMemo, useState } from 'react'

type FileType =
    | 'pdf'
    | 'word'
    | 'excel'
    | 'text'
    | 'image'

type Props = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onCreate: (data: {
        name: string
        fileType: FileType
        icon: string
    }) => void
}

const fileTypes = [
    {
        label: 'PDF',
        value: 'pdf',
        icon: '📕',
        extension: '.pdf',
    },
    {
        label: 'Word',
        value: 'word',
        icon: '📘',
        extension: '.docx',
    },
    {
        label: 'Excel',
        value: 'excel',
        icon: '📗',
        extension: '.xlsx',
    },
    {
        label: 'Text',
        value: 'text',
        icon: '📄',
        extension: '.txt',
    },
    {
        label: 'Image',
        value: 'image',
        icon: '🖼️',
        extension: '.png',
    },
]

export function CreateFile({
    open,
    onOpenChange,
    onCreate,
}: Props) {
    const [name, setName] = useState('')
    const [fileType, setFileType] = useState<FileType>('text')
    const [nameError, setNameError] = useState<string>("")

    const selectedType = useMemo(() => {
        return fileTypes.find(
            item => item.value === fileType
        )
    }, [fileType])

    function handleCreate() {
        if (!name.trim()) {
            setNameError("*Name can not be empty")
            return
        }
        onCreate({
            name: `${name}${selectedType?.extension}`,
            fileType,
            icon: selectedType?.icon || '📄',
        })
        setName('')
        setFileType('text')
        onOpenChange(false)
    }

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-105 -translate-x-1/2 -translate-y-1/2 outline-none">
                    <Card className="overflow-visible rounded-3xl! border border-black/5 bg-white p-4! shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                        <Flex direction="column" gap="5">
                            <Flex align="center" justify="between">
                                <Dialog.Title>
                                    <Text size="4" weight="bold">
                                        Create File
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
                                        }}
                                    >
                                        <Cross2Icon width={16} height={16} />
                                    </IconButton>
                                </Dialog.Close>
                            </Flex>

                            <Flex direction="column" gap="2" className='mb-1'>
                                <Text size="2" weight="medium">
                                    File Name
                                </Text>
                                <TextField.Root
                                    size="3"
                                    radius="large"
                                    placeholder="Enter file name"
                                    value={name}
                                    onChange={e => {
                                        setName(e.target.value)
                                        setNameError("")
                                    }
                                    }
                                    className='rounded-lg! h-10!'
                                />
                                {nameError && <p className='text-red-500'>{nameError}</p>}
                            </Flex>

                            <Flex direction="column" gap="2" className='mb-2'>
                                <Text size="2" weight="medium">
                                    File Type
                                </Text>
                                <Select.Root value={fileType}
                                    onValueChange={value =>
                                        setFileType(value as FileType)
                                    }
                                >
                                    <Select.Trigger radius="large" className='h-10! rounded-lg! cursor-pointer!' />
                                    <Select.Content position="popper" className="z-9999">
                                        {fileTypes.map(item => (
                                            <Select.Item key={item.value} value={item.value}>
                                                <Flex align="center" gap="2">
                                                    <Text size="4">
                                                        {item.icon}
                                                    </Text>
                                                    <Text size="2">
                                                        {item.label}
                                                    </Text>
                                                </Flex>
                                            </Select.Item>
                                        ))}
                                    </Select.Content>
                                </Select.Root>
                            </Flex>

                            <Flex
                                align="center"
                                gap="2"
                                className="rounded-xl border border-black/5 bg-gray-50 px-3 py-2 mb-2"
                            >
                                <Text size="2">
                                    File looks like:{' '}
                                    <Text size="5">
                                        {selectedType?.icon}
                                    </Text>
                                    {name || 'example'}
                                    {selectedType?.extension}
                                </Text>
                            </Flex>

                            <Flex justify="end">
                                <Button
                                    variant="soft"
                                    color="violet"
                                    radius="large"
                                    onClick={handleCreate}
                                    className='p-2! cursor-pointer! rounded-lg!'
                                >
                                    Create File
                                </Button>
                            </Flex>
                        </Flex>
                    </Card>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}