window.pricingData = {
  "modalities": {
    "image": {
      "name": "Image Annotation",
      "icon": "fa-regular fa-image",
      "methods": {
        "bounding_box": {
          "name": "Bounding Boxes & Cuboids",
          "price_per_100": 20.0,
          "description": "Standard rectangle borders and rotated cuboids around target classes."
        },
        "polygon": {
          "name": "Polygon Instance Segmentation",
          "price_per_100": 50.0,
          "description": "Detailed pixel contours tracing complex item silhouettes."
        },
        "keypoint": {
          "name": "Facial/Pose Keypoint Mapping",
          "price_per_100": 35.0,
          "description": "Skeletal joint alignment, facial tracking nodes, and pose landmarks."
        },
        "classification": {
          "name": "Image Classification & Tagging",
          "price_per_100": 15.0,
          "description": "Assigning single or multi-class categorizations and labels to datasets."
        }
      }
    },
    "video": {
      "name": "Video Annotation",
      "icon": "fa-solid fa-clapperboard",
      "methods": {
        "calibration": {
          "name": "Multi-Frame Object Calibration",
          "price_per_100": 45.0,
          "description": "Continuous calibration and stabilization of objects across sequential frames."
        },
        "interpolation": {
          "name": "Frame Interpolation Parsing",
          "price_per_100": 60.0,
          "description": "Coordinate box tracking using interpolated translation vectors between keyframes."
        },
        "timestamp": {
          "name": "Action Boundary Timestamps",
          "price_per_100": 25.0,
          "description": "Identifying and tagging precise start and end frames for action events."
        },
        "classification": {
          "name": "Video Classification & Tagging",
          "price_per_100": 15.0,
          "description": "Tagging class attributes, categories, and event labels on sequential frames."
        }
      }
    },
    "text_extraction": {
      "name": "Text Extraction & Structuring",
      "icon": "fa-solid fa-file-invoice",
      "methods": {
        "normalization": {
          "name": "Document & Table Structuring",
          "price_per_100": 25.0,
          "description": "Convert PDFs, layout grids, tables, and invoices into normalized, clean tabular data structures."
        },
        "handwriting": {
          "name": "Any-Format Handwriting Parsing",
          "price_per_100": 45.0,
          "description": "Convert handwritten notes, historical letters, and complex language manuscripts into reliable database strings."
        },
        "key_value": {
          "name": "Schema-Driven JSON Mapping",
          "price_per_100": 20.0,
          "description": "Extract unstructured document values to target key-value schemas (JSON/XML/YAML) with high-fidelity validation."
        }
      }
    },
    "text": {
      "name": "NLP & LLM Training",
      "icon": "fa-solid fa-align-left",
      "methods": {
        "ner": {
          "name": "Named Entity Recognition (NER)",
          "price_per_100": 15.0,
          "description": "Tagging key entities like names, organizations, places, dates, and codes inside text blocks."
        },
        "rlhf": {
          "name": "RLHF Conversation Tagging",
          "price_per_100": 50.0,
          "description": "Validating dialog threads, intent accuracy, and RLHF sentiment alignment grading."
        },
        "intent_breakdown": {
          "name": "Text Query Intent Breakdown",
          "price_per_100": 20.0,
          "description": "Categorizing user search queries, voice command phrases, and intent parameters."
        }
      }
    },
    "medical": {
      "name": "Medical Datasets",
      "icon": "fa-solid fa-heart-pulse",
      "methods": {
        "dicom_mask": {
          "name": "NIfTI & DICOM Multi-Plane Masks",
          "price_per_100": 110.0,
          "description": "Professional medical multi-plane slide segmentation and organ/anomaly masking."
        },
        "cell_labeling": {
          "name": "Pathological Cell Labeling",
          "price_per_100": 140.0,
          "description": "Precision boundary annotation on microscopic biological tissues and cells."
        },
        "hipaa_validation": {
          "name": "Compliance HIPAA Certification & Verification",
          "price_per_100": 170.0,
          "description": "Cleanroom verification and data de-identification review by certified medical specialists."
        }
      }
    },
    "audio": {
      "name": "Audio & Diarization",
      "icon": "fa-solid fa-microphone",
      "methods": {
        "transcription": {
          "name": "Transcription & Utterance Parsing",
          "price_per_100": 15.0,
          "description": "Converting verbal utterances to transcript texts, tagged with grammatical metadata."
        },
        "diarization": {
          "name": "Timestamped Speaker Diarization",
          "price_per_100": 25.0,
          "description": "Separating audio tracks by active speaker with millisecond-accuracy timeline boundaries."
        },
        "phonetic_accent": {
          "name": "Phonetic & Accent Tagging",
          "price_per_100": 35.0,
          "description": "Tracking phoneme subsets, dialect spikes, and speech accent nuances for voice engines."
        }
      }
    }
  }
};
