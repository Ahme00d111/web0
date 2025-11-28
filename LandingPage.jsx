import React, { useState } from 'react';
import './LandingPage.css';

const LandingPage = ({
    title = "مرحباً بكم في جامعة الرياض",
    subtitle = "نحن نقدم تعليماً عالي الجودة وفرصاً للنمو الأكاديمي والمهني.",
    studentsCount = 5000,
    professorsCount = 200,
    satisfactionRate = 85,
    logoSrc = "logo.png",
    heroImageSrc = "university-illustration.png",
    visaSrc = "visa.png",
    mastercardSrc = "mastercard.png",
    paypalSrc = "paypal.png"
}) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        courseType: 'online',
        location: '',
        payment: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (formData.name.trim().length < 2) {
            newErrors.name = 'يجب أن يكون الاسم على الأقل حرفين';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email.trim())) {
            newErrors.email = 'يرجى إدخال بريد إلكتروني صحيح';
        }

        if (!formData.payment) {
            newErrors.payment = 'يرجى اختيار طريقة الدفع';
        }

        if (formData.courseType === 'offline' && !formData.location) {
            newErrors.location = 'يرجى اختيار الموقع';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 2000);
    };

    return (
        <div className="landing-page" dir="rtl">
            {/* Navigation Bar */}
            <header className="navbar">
                <div className="container">
                    <div className="logo">
                        <img src={logoSrc} alt="شعار الجامعة" width="50" height="50" />
                        <span>جامعة الدلتا التكنولوجية</span>
                    </div>
                    <nav>
                        <ul>
                            <li><a href="#home">الرئيسية</a></li>
                            <li><a href="#about">عن الجامعة</a></li>
                            <li><a href="#contact">اتصل بنا</a></li>
                        </ul>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <h1>{title}</h1>
                        <p>{subtitle}</p>
                        <img src={heroImageSrc} alt="رسم توضيحي للجامعة" className="hero-image" />
                    </div>
                </div>
            </section>

            {/* Cards Section */}
            <section className="cards-section">
                <div className="container">
                    <div className="cards">
                        {/* Left Card: Numeric Info */}
                        <div className="card info-card">
                            <h2>إحصائيات الجامعة</h2>
                            <div className="stat">
                                <span className="number">{studentsCount.toLocaleString()}</span>
                                <span className="label">طالب</span>
                            </div>
                            <div className="stat">
                                <span className="number">{professorsCount}</span>
                                <span className="label">أستاذ</span>
                            </div>
                            <div className="progress-bar">
                                <label>معدل الرضا: {satisfactionRate}%</label>
                                <div className="progress" style={{ width: `${satisfactionRate}%` }}></div>
                            </div>
                        </div>

                        {/* Right Card: Form */}
                        <div className="card form-card">
                            <h2>التسجيل في الدورة</h2>
                            {!isSubmitted ? (
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label htmlFor="name">الاسم الكامل</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        {errors.name && <span className="error">{errors.name}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">البريد الإلكتروني</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        {errors.email && <span className="error">{errors.email}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label>نوع الدورة</label>
                                        <div className="radio-group">
                                            <input
                                                type="radio"
                                                id="online"
                                                name="courseType"
                                                value="online"
                                                checked={formData.courseType === 'online'}
                                                onChange={handleInputChange}
                                            />
                                            <label htmlFor="online">عبر الإنترنت</label>
                                            <input
                                                type="radio"
                                                id="offline"
                                                name="courseType"
                                                value="offline"
                                                checked={formData.courseType === 'offline'}
                                                onChange={handleInputChange}
                                            />
                                            <label htmlFor="offline">حضوري</label>
                                        </div>
                                    </div>
                                    {formData.courseType === 'offline' && (
                                        <div className="form-group">
                                            <label htmlFor="location">الموقع</label>
                                            <select
                                                id="location"
                                                name="location"
                                                value={formData.location}
                                                onChange={handleInputChange}
                                            >
                                                <option value="">اختر الموقع</option>
                                                <option value="riyadh">الرياض</option>
                                                <option value="jeddah">جدة</option>
                                            </select>
                                            {errors.location && <span className="error">{errors.location}</span>}
                                        </div>
                                    )}
                                    <div className="form-group">
                                        <label htmlFor="payment">طريقة الدفع</label>
                                        <select
                                            id="payment"
                                            name="payment"
                                            value={formData.payment}
                                            onChange={handleInputChange}
                                            required
                                        >
                                            <option value="">اختر طريقة الدفع</option>
                                            <option value="credit">بطاقة ائتمان</option>
                                            <option value="paypal">باي بال</option>
                                        </select>
                                        {errors.payment && <span className="error">{errors.payment}</span>}
                                    </div>
                                    <div className="payment-icons">
                                        <img src={visaSrc} alt="فيزا" />
                                        <img src={mastercardSrc} alt="ماستركارد" />
                                        <img src={paypalSrc} alt="باي بال" />
                                    </div>
                                    <button type="submit" className="cta-button" disabled={isSubmitting}>
                                        {isSubmitting ? 'جاري التسجيل...' : 'تسجيل'}
                                    </button>
                                </form>
                            ) : (
                                <div className="confirmation">
                                    <p>تم التسجيل بنجاح! شكراً لك.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
