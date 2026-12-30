const result = [page.find<HTMLTextAreaElement>('[name="feedback"]').value, page.texts('.feedback-message'), page
    .find('.feedback-message')
    .classList
    .contains('error')];