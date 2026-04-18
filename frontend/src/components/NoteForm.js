import React, { useState, useEffect } from 'react';

const NoteForm = ({ note, onSubmit, onCancel, isEdit }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (note) {
            setTitle(note.title || '');
            setContent(note.content || '');
        }
    }, [note]);

    const validate = () => {
        const newErrors = {};
        if (!title.trim()) {
            newErrors.title = '标题不能为空';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit({ title: title.trim(), content: content.trim() });
        }
    };

    return (
        <div className="card">
            <div className="card-header bg-primary text-white">
                <h5 className="card-title mb-0">
                    {isEdit ? '编辑笔记' : '新建笔记'}
                </h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="title" className="form-label">
                            标题 <span className="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="输入笔记标题"
                        />
                        {errors.title && (
                            <div className="invalid-feedback">{errors.title}</div>
                        )}
                    </div>

                    <div className="mb-4">
                        <label htmlFor="content" className="form-label">
                            内容
                        </label>
                        <textarea
                            className="form-control"
                            id="content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows="8"
                            placeholder="输入笔记内容..."
                        />
                    </div>

                    <div className="d-flex justify-content-end gap-2">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onCancel}
                        >
                            取消
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            {isEdit ? '保存修改' : '创建笔记'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NoteForm;
