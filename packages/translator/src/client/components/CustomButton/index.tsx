import type { CustomPublishButton, CustomSaveButton } from 'payload';

export const CustomButton = (type: 'publish' | 'save'): CustomPublishButton | CustomSaveButton => {
  return {
    clientProps: {
      type,
    },
    path: '@elliott-w/payload-enchants-translator/client#CustomButtonWithTranslator',
  };
};
