'use client'

import { useEffect, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'

export function RenameDialog({
  open,
  onOpenChange,
  branchTitle,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  branchTitle: string
  onConfirm: (title: string) => void
}) {
  const [value, setValue] = useState(branchTitle)

  useEffect(() => {
    if (open) setValue(branchTitle)
  }, [open, branchTitle])

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-foreground/40 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          aria-labelledby="rename-branch-title"
          aria-describedby="rename-branch-description"
          className="relative z-50 mx-3 w-[min(92vw,24rem)] rounded-[16px] border border-border bg-chrome p-5 shadow-[0_24px_60px_-20px_rgba(30,40,25,0.5)]"
        >
          <Dialog.Title id="rename-branch-title" className="font-serif text-[22px] font-semibold leading-tight text-foreground">
            Rename branch
          </Dialog.Title>
          <Dialog.Description id="rename-branch-description" className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            Update &ldquo;{branchTitle}&rdquo;. Its leaves and progress stay exactly as they are.
          </Dialog.Description>
          <div className="mt-4 flex flex-col gap-3">
            <label htmlFor="rename-branch-name" className="text-[13px] font-semibold text-ink-soft">
              Branch name
            </label>
            <input
              id="rename-branch-name"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              maxLength={60}
              autoFocus
              className="h-10 w-full rounded-[9px] border border-input bg-chrome px-3 text-[15px] text-foreground placeholder:text-muted-foreground focus-visible:border-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            />
            <div className="flex items-center justify-end gap-2">
              <Dialog.Close
                render={
                  <button
                    type="button"
                    className="flex h-9 items-center rounded-[9px] px-3.5 text-[14px] font-semibold text-ink-soft transition-colors hover:bg-secondary"
                  />
                }
              >
                Cancel
              </Dialog.Close>
              <button
                type="button"
                disabled={!value.trim()}
                onClick={() => onConfirm(value.trim())}
                className="flex h-9 items-center rounded-[9px] bg-moss px-3.5 text-[14px] font-semibold text-chrome transition-opacity hover:brightness-110 disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function DeleteConfirmDialog({
  open,
  onOpenChange,
  branchTitle,
  taskCount,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  branchTitle: string
  taskCount: number
  onConfirm: () => void
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-foreground/40 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          aria-labelledby="delete-branch-title"
          aria-describedby="delete-branch-description"
          className="relative z-50 mx-3 w-[min(92vw,24rem)] rounded-[16px] border border-border bg-chrome p-5 shadow-[0_24px_60px_-20px_rgba(30,40,25,0.5)]"
        >
          <Dialog.Title id="delete-branch-title" className="font-serif text-[22px] font-semibold leading-tight text-foreground">
            Delete this branch?
          </Dialog.Title>
          <Dialog.Description id="delete-branch-description" className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            &ldquo;{branchTitle}&rdquo; will be removed from the tree
            {taskCount > 0 ? ` along with its ${taskCount} ${taskCount === 1 ? 'leaf' : 'leaves'}` : ''}.
            This can&rsquo;t be undone.
          </Dialog.Description>
          <div className="mt-5 flex items-center justify-end gap-2">
            <Dialog.Close
              render={
                <button
                  type="button"
                  className="flex h-9 items-center rounded-[9px] px-3.5 text-[14px] font-semibold text-ink-soft transition-colors hover:bg-secondary"
                />
              }
            >
              Keep branch
            </Dialog.Close>
            <button
              type="button"
              onClick={() => {
                onConfirm()
                onOpenChange(false)
              }}
              className="flex h-9 items-center rounded-[9px] bg-destructive px-3.5 text-[14px] font-semibold text-chrome transition-opacity hover:brightness-110"
            >
              Delete branch
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
