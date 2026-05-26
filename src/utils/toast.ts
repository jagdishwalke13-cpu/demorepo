/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { toast as hotToast } from 'react-hot-toast';

export const toast = {
  success: (message: string) => {
    hotToast.success(message, {
      duration: 3000,
      position: 'top-right',
      style: {
        background: '#ECFDF5',
        color: '#047857',
        border: '1px solid #A7F3D0',
        fontWeight: '600',
        fontSize: '13px',
        borderRadius: '12px',
        padding: '12px 16px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
      },
      iconTheme: {
        primary: '#10B981',
        secondary: '#FFFFFF'
      }
    });
  },

  error: (message: string) => {
    hotToast.error(message, {
      duration: 5000,
      position: 'top-right',
      style: {
        background: '#FEF2F2',
        color: '#B91C1C',
        border: '1px solid #FECACA',
        fontWeight: '600',
        fontSize: '13px',
        borderRadius: '12px',
        padding: '12px 16px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
      },
      iconTheme: {
        primary: '#EF4444',
        secondary: '#FFFFFF'
      }
    });
  },

  info: (message: string) => {
    hotToast(message, {
      duration: 3000,
      position: 'top-right',
      icon: 'ℹ️',
      style: {
        background: '#EFF6FF',
        color: '#1D4ED8',
        border: '1px solid #BFDBFE',
        fontWeight: '600',
        fontSize: '13px',
        borderRadius: '12px',
        padding: '12px 16px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
      }
    });
  },

  warning: (message: string) => {
    hotToast(message, {
      duration: 4000,
      position: 'top-right',
      icon: '⚠️',
      style: {
        background: '#FFFBEB',
        color: '#B45309',
        border: '1px solid #FDE68A',
        fontWeight: '600',
        fontSize: '13px',
        borderRadius: '12px',
        padding: '12px 16px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
      }
    });
  }
};
