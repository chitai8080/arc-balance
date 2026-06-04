import { AppKit } from '@circle-fin/app-kit'

export type UnifiedBalanceStepName =
  | 'deposit.started'
  | 'deposit.succeeded'
  | 'deposit.failed'
  | 'spend.started'
  | 'spend.succeeded'
  | 'spend.failed'

export interface UnifiedBalanceEventPayload {
  tags?: {
    opName?: string
    chain?: string
  }
  data?: {
    txHash?: string
    explorerUrl?: string
    message?: string
    amount?: string
    destinationChain?: string
    recipientAddress?: string
  }
}

type StepHandler = (step: UnifiedBalanceStepName, payload: UnifiedBalanceEventPayload) => void

const parseBooleanEnv = (value: string | undefined): boolean => {
  if (!value) {
    return false
  }
  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase())
}

export const createAppKit = (): AppKit => {
  return new AppKit({
    disableErrorReporting: parseBooleanEnv(import.meta.env.VITE_APPKIT_DISABLE_ERROR_REPORTING),
  })
}

export const attachUnifiedBalanceListeners = (kit: AppKit, onStep: StepHandler): (() => void) => {
  const listeners: Array<[string, UnifiedBalanceStepName]> = [
    ['gateway.deposit.started', 'deposit.started'],
    ['gateway.deposit.succeeded', 'deposit.succeeded'],
    ['gateway.deposit.failed', 'deposit.failed'],
    ['gateway.spend.started', 'spend.started'],
    ['gateway.spend.succeeded', 'spend.succeeded'],
    ['gateway.spend.failed', 'spend.failed'],
  ]

  const handlers = listeners.map(([eventName, step]) => {
    const handler = (payload: unknown) => onStep(step, payload as UnifiedBalanceEventPayload)
    kit.unifiedBalance.on(eventName, handler)
    return [eventName, handler] as const
  })

  return () => {
    handlers.forEach(([eventName, handler]) => {
      kit.unifiedBalance.off(eventName, handler)
    })
  }
}
